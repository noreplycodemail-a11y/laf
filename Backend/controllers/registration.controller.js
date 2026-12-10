import RegistrationModel from "../models/RegistrationModel.js";
import RegistrationPaymentModel from "../models/RegistrationPaymentModel.js";
import cloudinary from "../config/cloudinary.js";
import {
  calculatePrice,
  resolvePricingTier,
} from "../utils/registration.pricing.js";
import { sendEmail } from "../utils/mailer.js";
import {
  registrationSuccessEmail,
  paymentVerifiedEmail,
  paymentRejectedEmail,
  applicationApprovedEmail,
  applicationRejectedEmail,
} from "../utils/email-templates.js";

import {
  razorpay,
  createRazorpayOrder,
  verifyPaymentSignature,
  verifyWebhookSignature,
} from "../config/razorpay.js";

const uploadPublicFile = (file, folder = "laf/registrations") => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "auto" },
      (error, result) => {
        if (error) return reject(error);
        resolve({
          public_id: result.public_id || "",
          public_url: result.secure_url || "",
          url: result.secure_url || "",
          name: file.originalname || "",
          type: file.mimetype || "",
        });
      }
    );
    stream.end(file.buffer);
  });
};


export const razorpayWebhook = async (req, res) => {
  try {
    const signature = req.headers["x-razorpay-signature"];
    const eventId = req.headers["x-razorpay-event-id"];

    if (!signature) {
      return res.status(400).json({ success: false, message: "No signature" });
    }

    // 1. Verify webhook signature (raw body)
    const isValid = verifyWebhookSignature(req.rawBody, signature);
    if (!isValid) {
      return res.status(400).json({ success: false, message: "Invalid webhook signature" });
    }

    // 2. Respond 200 immediately (Razorpay requires < 5s)
    res.status(200).json({ success: true });

    // 3. Process in background
    const event = JSON.parse(req.rawBody);

    if (event.event === "payment.captured" || event.event === "order.paid") {
      const paymentEntity =
        event.payload?.payment?.entity || event.payload?.order?.entity;

      const orderId = paymentEntity?.order_id;
      const paymentId = paymentEntity?.id;
      const method = paymentEntity?.method || "";

      if (!orderId) return;

      const payment = await RegistrationPaymentModel.findOne({
        razorpay_order_id: orderId,
      });

      if (!payment || payment.status === "paid") return; // idempotent

      payment.status = "paid";
      payment.razorpay_payment_id = paymentId || payment.razorpay_payment_id;
      payment.payment_method = method;
      payment.paid_at = new Date();
      await payment.save();

      const registration = await RegistrationModel.findById(payment.registrationId);
      if (registration) {
        registration.payment_status = true;
        registration.payment_status_actionAt = new Date();
        registration.payment_rejection_reason = "";
        await registration.save();

        // Email
        try {
          const { subject, html } = paymentVerifiedEmail(registration);
          sendEmail({ to: registration.step1.email, subject, html });
        } catch (mailErr) {
          console.error("Webhook email error:", mailErr);
        }
      }
    }

    // Handle failure
    if (event.event === "payment.failed") {
      const paymentEntity = event.payload?.payment?.entity;
      const orderId = paymentEntity?.order_id;
      if (!orderId) return;

      await RegistrationPaymentModel.findOneAndUpdate(
        { razorpay_order_id: orderId, status: { $ne: "paid" } },
        { status: "failed" }
      );
    }
  } catch (error) {
    console.error("Webhook error:", error);
    // Already responded 200 if reached here
  }
};


export const verifyRazorpayPayment = async (req, res) => {
  try {
    const {
      registrationId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body || {};

    if (!registrationId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Missing payment verification fields",
      });
    }

    // 1. Verify signature
    const isValid = verifyPaymentSignature({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    // 2. Find registration + payment record
    const registration = await RegistrationModel.findById(registrationId);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    const payment = await RegistrationPaymentModel.findOne({
      registrationId,
      razorpay_order_id,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment record not found",
      });
    }

    // 3. Idempotency — already paid?
    if (payment.status === "paid") {
      return res.status(200).json({
        success: true,
        message: "Payment already verified",
        data: registration,
      });
    }

    // 4. Update payment record
    payment.razorpay_payment_id = razorpay_payment_id;
    payment.razorpay_signature = razorpay_signature;
    payment.status = "paid";
    payment.paid_at = new Date();
    await payment.save();

    // 5. Auto-verify payment on registration (admin still needs to approve)
    registration.payment_status = true;
    registration.payment_status_actionAt = new Date();
    registration.payment_rejection_reason = "";
    await registration.save();

    // 6. Send payment verified email
    try {
      const { subject, html } = paymentVerifiedEmail(registration);
      sendEmail({ to: registration.step1.email, subject, html });
    } catch (mailErr) {
      console.error("Payment verified email error:", mailErr);
    }

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      data: registration,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/* ==========================================
   CREATE — POST /api/registrations
========================================== */
export const createRegistration = async (req, res) => {
  try {
    let step1 = req.body?.step1 || {};
    let step2 = req.body?.step2 || {};

    if (typeof step1 === "string") {
      try {
        step1 = JSON.parse(step1);
      } catch {
        return res.status(400).json({ success: false, message: "Invalid step1 JSON" });
      }
    }
    if (typeof step2 === "string") {
      try {
        step2 = JSON.parse(step2);
      } catch {
        return res.status(400).json({ success: false, message: "Invalid step2 JSON" });
      }
    }

    const { closed, tier } = resolvePricingTier(new Date());
    if (closed) {
      return res.status(400).json({
        success: false,
        message: "Registration closed. (Last date: 10th Jan 2027)",
      });
    }

    const required = [
      "title",
      "full_name",
      "email",
      "phone",
      "registration_type",
      "membership_type",
    ];
    for (const f of required) {
      if (!step1[f]) {
        return res.status(400).json({
          success: false,
          message: `Missing required field: ${f}`,
        });
      }
    }

    if (!/^[6-9]\d{9}$/.test(String(step1.phone).trim())) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit phone number starting with 6, 7, 8, or 9",
      });
    }

    if (
      step1.membership_type === "non_laa_members" &&
      !step1.non_laa_sub_type
    ) {
      return res.status(400).json({
        success: false,
        message: "Non-LAA sub type is required",
      });
    }
    if (step1.membership_type === "laa_members") {
      if (!step1.proposer_laa_name || !step1.laa_membership_no) {
        return res.status(400).json({
          success: false,
          message: "Proposer name & LAA membership no are required",
        });
      }
    }
    if (step1.registration_type === "registration_plus_stay") {
      if (!step1.stay_category || !step1.package) {
        return res.status(400).json({
          success: false,
          message: "Stay category & package are required",
        });
      }
    }

    const price = calculatePrice({
      registration_type: step1.registration_type,
      membership_type: step1.membership_type,
      non_laa_sub_type: step1.non_laa_sub_type,
      stay_category: step1.stay_category,
      package: step1.package,
      pricing_type: tier,
    });

    if (price === null) {
      return res.status(400).json({
        success: false,
        message: "Invalid pricing combination",
      });
    }

    let coaCertificateData = step1.coa_certificate || null;
    let paymentReceiptData = step2.payment_receipt || null;

    const coaFile = req.files?.coa_certificate?.[0];
    const receiptFile = req.files?.payment_receipt?.[0];

    if (coaFile) {
      coaCertificateData = await uploadPublicFile(coaFile, "laf/registrations/coa");
    }
    if (receiptFile) {
      paymentReceiptData = await uploadPublicFile(receiptFile, "laf/registrations/receipts");
    }

    const doc = await RegistrationModel.create({
      step1: {
        ...step1,
        coa_certificate: coaCertificateData,
        pricing_type: tier,
        price,
      },
      step2: {
        ...step2,
        payment_receipt: paymentReceiptData,
        payment_date: step2.payment_date ? new Date(step2.payment_date) : null,
      },
    });

        // 🆕 PAID → Create Razorpay Order
    let razorpayOrder = null;
    let paymentRecord = null;

    if (price > 0) {
      try {
        razorpayOrder = await createRazorpayOrder({
          amount: price,
          receipt: `reg_${doc._id}`,
          notes: {
            registrationId: String(doc._id),
            email: doc.step1.email,
            name: doc.step1.full_name,
          },
        });

        paymentRecord = await RegistrationPaymentModel.create({
          registrationId: doc._id,
          amount: price,
          razorpay_order_id: razorpayOrder.id,
          status: "created",
        });
      } catch (rzpErr) {
  // 🔍 DEBUG — actual error print
  console.error("════════ RAZORPAY ORDER ERROR ════════");
  console.error("Message:", rzpErr?.message);
  console.error("Status:", rzpErr?.statusCode);
  console.error("Error object:", rzpErr?.error);
  console.error("Full:", JSON.stringify(rzpErr, null, 2));
  console.error("═══════════════════════════════════════");

  await RegistrationModel.findByIdAndDelete(doc._id);
  return res.status(500).json({
    success: false,
    message: "Failed to initiate payment. Please try again.",
  });
}
    }

        // 🆕 Fire-and-forget email (only for free; paid will get after payment)
    if (price === 0) {
      try {
        const { subject, html } = registrationSuccessEmail(doc);
        sendEmail({ to: doc.step1.email, subject, html });
      } catch (mailErr) {
        console.error("Registration email error:", mailErr);
      }
    }

    return res.status(201).json({
      success: true,
      message: price === 0
        ? "Registration confirmed"
        : "Registration created. Please complete payment.",
      data: {
        registration: doc,
        payment: razorpayOrder
          ? {
              key_id: process.env.RAZORPAY_KEY_ID,
              order_id: razorpayOrder.id,
              amount: razorpayOrder.amount,
              currency: razorpayOrder.currency,
              name: "Lucknow Architecture Festival",
              description: "Registration Fee",
              prefill: {
                name: doc.step1.full_name,
                email: doc.step1.email,
                contact: doc.step1.phone,
              },
            }
          : null,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/* ==========================================
   GET ALL — GET /api/registration
========================================== */
export const getAllRegistrations = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      payment_status,
      application_status,
      registration_type,
      membership_type,
      non_laa_sub_type,
      pricing_type,
      from,
      to,
    } = req.query;

    const filter = {};

    if (search && search.trim()) {
      const rx = new RegExp(search.trim(), "i");
      filter.$or = [
        { "step1.full_name": rx },
        { "step1.email": rx },
        { "step1.phone": rx },
        { "step2.txn_id": rx },
        { "step2.utr_number": rx },
      ];
    }

    if (payment_status !== undefined && payment_status !== "") {
      filter.payment_status = payment_status === "true";
    }
    if (application_status !== undefined && application_status !== "") {
      filter.application_status = application_status === "true";
    }

    if (registration_type) filter["step1.registration_type"] = registration_type;
    if (membership_type) filter["step1.membership_type"] = membership_type;
    if (non_laa_sub_type) filter["step1.non_laa_sub_type"] = non_laa_sub_type;
    if (pricing_type) filter["step1.pricing_type"] = pricing_type;

    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [data, total] = await Promise.all([
      RegistrationModel.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .lean(),
      RegistrationModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
        hasNext: pageNum * limitNum < total,
        hasPrev: pageNum > 1,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/* ==========================================
   GET BY ID — GET /api/registration/:id
========================================== */
export const getRegistrationById = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await RegistrationModel.findById(id);
    if (!doc) {
      return res
        .status(404)
        .json({ success: false, message: "Registration not found" });
    }
    return res.status(200).json({ success: true, data: doc });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/* ==========================================
   VERIFY PAYMENT — PATCH /api/registration/:id/verify-payment
========================================== */
export const verifyPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await RegistrationModel.findById(id);
    if (!doc) {
      return res
        .status(404)
        .json({ success: false, message: "Registration not found" });
    }

    doc.payment_status = true;
    doc.payment_status_actionAt = new Date();
    doc.payment_rejection_reason = "";
    await doc.save();

    // 🆕 Fire-and-forget email
    try {
      const { subject, html } = paymentVerifiedEmail(doc);
      sendEmail({ to: doc.step1.email, subject, html });
    } catch (mailErr) {
      console.error("Payment verified email error:", mailErr);
    }

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      data: doc,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/* ==========================================
   REJECT PAYMENT — PATCH /api/registration/:id/reject-payment
   Body: { rejection_reason?: string }
========================================== */
export const rejectPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { rejection_reason = "" } = req.body || {};

    const doc = await RegistrationModel.findById(id);
    if (!doc) {
      return res
        .status(404)
        .json({ success: false, message: "Registration not found" });
    }

    doc.payment_status = false;
    doc.payment_status_actionAt = new Date();
    doc.payment_rejection_reason = rejection_reason;

    // Also reset application approval if payment is rejected
    doc.application_status = false;
    doc.application_status_actionAt = new Date();

    await doc.save();

    // 🆕 Fire-and-forget email
    try {
      const { subject, html } = paymentRejectedEmail(doc);
      sendEmail({ to: doc.step1.email, subject, html });
    } catch (mailErr) {
      console.error("Payment rejected email error:", mailErr);
    }

    return res.status(200).json({
      success: true,
      message: "Payment rejected",
      data: doc,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/* ==========================================
   APPROVE APPLICATION — PATCH /api/registration/:id/approve
========================================== */
export const approveApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await RegistrationModel.findById(id);
    if (!doc) {
      return res
        .status(404)
        .json({ success: false, message: "Registration not found" });
    }

      const isFree = doc.step1?.price == null || doc.step1?.price === 0;
      if (!isFree && !doc.payment_status) {
        return res.status(400).json({
          success: false,
          message: "Payment must be verified before approving application",
        });
      }

      doc.application_status = true;
      doc.application_status_actionAt = new Date();
      doc.rejection_reason = "";
      await doc.save();

      // 🆕 Fire-and-forget email
      try {
        const { subject, html } = applicationApprovedEmail(doc);
        sendEmail({ to: doc.step1.email, subject, html });
      } catch (mailErr) {
        console.error("Application approved email error:", mailErr);
      }

      return res.status(200).json({
        success: true,
        message: "Application approved successfully",
        data: doc,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  };

  /* ==========================================
     REJECT APPLICATION — PATCH /api/registration/:id/reject
     Body: { rejection_reason?: string }
  ========================================== */
  export const rejectApplication = async (req, res) => {
    try {
      const { id } = req.params;
      const { rejection_reason = "" } = req.body || {};

      const doc = await RegistrationModel.findById(id);
      if (!doc) {
        return res
          .status(404)
          .json({ success: false, message: "Registration not found" });
      }

      doc.application_status = false;
      doc.application_status_actionAt = new Date();
      doc.rejection_reason = rejection_reason;
      await doc.save();

      // 🆕 Fire-and-forget email
      try {
        const { subject, html } = applicationRejectedEmail(doc);
        sendEmail({ to: doc.step1.email, subject, html });
      } catch (mailErr) {
        console.error("Application rejected email error:", mailErr);
      }

      return res.status(200).json({
        success: true,
        message: "Application rejected",
        data: doc,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  };

/* ==========================================
   GET ALL PAYMENTS — GET /api/registrations/payments
========================================== */
export const getAllRegistrationPayments = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      payment_status,
      registration_type,
      membership_type,
      pricing_type,
    } = req.query;

    const matchStage = {};

    if (search && search.trim()) {
      const rx = new RegExp(search.trim(), "i");
      matchStage.$or = [
        { "registrationId.step1.full_name": rx },
        { "registrationId.step1.phone": rx },
        { "registrationId.step1.email": rx },
      ];
    }

    if (payment_status !== undefined && payment_status !== "") {
      matchStage["registrationId.payment_status"] = payment_status === "true";
    }
    if (registration_type) {
      matchStage["registrationId.step1.registration_type"] = registration_type;
    }
    if (membership_type) {
      matchStage["registrationId.step1.membership_type"] = membership_type;
    }
    if (pricing_type) {
      matchStage["registrationId.step1.pricing_type"] = pricing_type;
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const pipeline = [
      {
        $lookup: {
          from: RegistrationModel.collection.name,
          localField: "registrationId",
          foreignField: "_id",
          as: "registrationId",
        },
      },
      { $unwind: "$registrationId" },
      ...(Object.keys(matchStage).length ? [{ $match: matchStage }] : []),
      { $sort: { createdAt: -1 } },
      {
        $facet: {
          data: [{ $skip: skip }, { $limit: limitNum }],
          totalCount: [{ $count: "count" }],
        },
      },
    ];

    const result = await RegistrationPaymentModel.aggregate(pipeline);
    const data = result[0]?.data || [];
    const total = result[0]?.totalCount?.[0]?.count || 0;

    return res.status(200).json({
      success: true,
      data,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
        hasNext: pageNum * limitNum < total,
        hasPrev: pageNum > 1,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};