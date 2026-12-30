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
  newRegistrationAdminEmail,
  // paymentVerifiedEmail,
  // paymentRejectedEmail,
  // applicationApprovedEmail,
  // applicationRejectedEmail,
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


const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sendRegistrationConfirmationEmails = (doc) => {
  try {
    const userMail = registrationSuccessEmail(doc);
    if (doc?.step1?.email) {
      sendEmail({ to: doc.step1.email, ...userMail });
    }
  } catch (mailErr) {
    console.error("User registration email error:", mailErr);
  }

  try {
    const senderRecipient = process.env.Owner_mail || "lucknowarchitecturefestival@gmail.com";
    if (senderRecipient) {
      const adminMail = newRegistrationAdminEmail(doc);
      sendEmail({
        to: senderRecipient,
        cc: " lucknowarchitects@gmail.com",
        ...adminMail,
      });
    }
  } catch (mailErr) {
    console.error("Sender registration notification email error:", mailErr);
  }
};

/**
 * Atomically marks a Razorpay payment as paid and creates (or verifies)
 * the linked RegistrationModel document exactly once across verify & webhook calls.
 */
const finalizePaidRegistration = async ({
  razorpay_order_id,
  razorpay_payment_id = "",
  razorpay_signature = "",
  payment_method = "",
}) => {
  const existing = await RegistrationPaymentModel.findOne({ razorpay_order_id });
  if (!existing) {
    return { status: 404, message: "Payment record not found", registration: null };
  }

  if (existing.status === "paid" && existing.registrationId) {
    const registration = await RegistrationModel.findById(existing.registrationId);
    return { status: 200, alreadyPaid: true, registration };
  }

  // Atomically claim the payment record to prevent duplicate registrations
  // when verify-payment and Razorpay webhook fire concurrently.
  const claimed = await RegistrationPaymentModel.findOneAndUpdate(
    { razorpay_order_id, status: { $in: ["created", "failed"] } },
    { $set: { status: "processing" } },
    { new: true }
  );

  if (!claimed) {
    // Another request is currently finalizing this order; wait briefly for it to complete.
    for (let i = 0; i < 15; i++) {
      await sleep(150);
      const latest = await RegistrationPaymentModel.findOne({ razorpay_order_id });
      if (latest?.status === "paid" && latest.registrationId) {
        const registration = await RegistrationModel.findById(latest.registrationId);
        return { status: 200, alreadyPaid: true, registration };
      }
      if (latest && latest.status !== "processing") {
        break;
      }
    }
    return {
      status: 409,
      message: "Payment is being processed. Please refresh or check shortly.",
      registration: null,
    };
  }

  try {
    let registration = null;

    if (claimed.registrationId) {
      // Legacy flow compatibility: registration already existed before payment
      registration = await RegistrationModel.findById(claimed.registrationId);
      if (!registration) {
        await RegistrationPaymentModel.updateOne(
          { _id: claimed._id, status: "processing" },
          { $set: { status: "created" } }
        );
        return { status: 404, message: "Registration not found", registration: null };
      }

      registration.payment_status = true;
      registration.payment_status_actionAt = new Date();
      registration.payment_rejection_reason = "";
      if (razorpay_payment_id && !registration.step2?.txn_id) {
        registration.step2 = {
          ...(registration.step2?.toObject?.() || registration.step2 || {}),
          txn_id: razorpay_payment_id,
          payment_date: registration.step2?.payment_date || new Date(),
        };
      }
      await registration.save();
    } else if (claimed.pending_registration) {
      const pending = claimed.pending_registration;
      registration = await RegistrationModel.create({
        step1: pending.step1,
        step2: {
          ...(pending.step2 || {}),
          txn_id: pending.step2?.txn_id || razorpay_payment_id || "",
          payment_date: pending.step2?.payment_date || new Date(),
        },
        payment_status: true,
        payment_status_actionAt: new Date(),
        payment_rejection_reason: "",
      });
    } else {
      await RegistrationPaymentModel.updateOne(
        { _id: claimed._id, status: "processing" },
        { $set: { status: "created" } }
      );
      return {
        status: 400,
        message: "Registration data missing for this payment order",
        registration: null,
      };
    }

    claimed.registrationId = registration._id;
    claimed.status = "paid";
    if (razorpay_payment_id) claimed.razorpay_payment_id = razorpay_payment_id;
    if (razorpay_signature) claimed.razorpay_signature = razorpay_signature;
    if (payment_method) claimed.payment_method = payment_method;
    claimed.paid_at = new Date();
    claimed.pending_registration = null;
    await claimed.save();

    sendRegistrationConfirmationEmails(registration);

    return { status: 200, alreadyPaid: false, registration };
  } catch (err) {
    await RegistrationPaymentModel.updateOne(
      { _id: claimed._id, status: "processing", registrationId: null },
      { $set: { status: "created" } }
    );
    throw err;
  }
};


export const razorpayWebhook = async (req, res) => {
  try {
    const signature = req.headers["x-razorpay-signature"];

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
      const paymentEntity = event.payload?.payment?.entity;
      const orderEntity = event.payload?.order?.entity;

      const orderId = paymentEntity?.order_id || orderEntity?.id;
      const paymentId = paymentEntity?.id || "";
      const method = paymentEntity?.method || "";

      if (!orderId) return;

      await finalizePaidRegistration({
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        payment_method: method,
      });
    }

    // Handle failure
    if (event.event === "payment.failed") {
      const paymentEntity = event.payload?.payment?.entity;
      const orderId = paymentEntity?.order_id;
      if (!orderId) return;

      await RegistrationPaymentModel.findOneAndUpdate(
        { razorpay_order_id: orderId, status: { $nin: ["paid", "processing"] } },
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
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body || {};

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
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

    // 2. Finalize payment & create (or retrieve) registration
    const result = await finalizePaidRegistration({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });

    if (result.status !== 200 || !result.registration) {
      return res.status(result.status || 400).json({
        success: false,
        message: result.message || "Payment verification failed",
      });
    }

    return res.status(200).json({
      success: true,
      message: result.alreadyPaid
        ? "Payment already verified"
        : "Payment verified successfully",
      data: result.registration,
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
        message: "Registration closed. (Last date: 5th Jan 2027)",
      });
    }

    const required = [
      "title",
      "full_name",
      "email",
      "phone",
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

    if (
      !["laa_members", "non_laa_members", "students"].includes(
        step1.membership_type
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid membership type",
      });
    }

    const registrationType =
      step1.membership_type === "students"
        ? "registration"
        : step1.registration_type;
    if (!["registration", "registration_plus_stay"].includes(registrationType)) {
      return res.status(400).json({
        success: false,
        message: "Select a valid registration type",
      });
    }

    if (step1.declaration !== true && step1.declaration !== "true") {
      return res.status(400).json({
        success: false,
        message: "Accept the declaration",
      });
    }

    if (!/^\S+@\S+\.\S+$/.test(String(step1.email).trim())) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address",
      });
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
    if (
      step1.membership_type === "non_laa_members" &&
      step1.non_laa_sub_type === "supporting_organisation"
    ) {
      const supportingOrganisationFields = [
        ["supporting_organisation_name", "Name of Supporting Organization"],
        [
          "supporting_organisation_president_name",
          "Name of President/General Secretary",
        ],
        [
          "supporting_organisation_contact_number",
          "Organisation Contact Number",
        ],
      ];
      for (const [field, label] of supportingOrganisationFields) {
        if (!String(step1[field] || "").trim()) {
          return res.status(400).json({
            success: false,
            message: `${label} is required`,
          });
        }
      }
      if (!/^[6-9]\d{9}$/.test(step1.supporting_organisation_contact_number)) {
        return res.status(400).json({
          success: false,
          message:
            "Enter a valid 10-digit Organisation Contact Number starting with 6, 7, 8, or 9",
        });
      }
    }
    if (step1.membership_type === "laa_members") {
      if (!step1.laa_membership_no) {
        return res.status(400).json({
          success: false,
          message: "Proposer name & LAA membership no are required",
        });
      }
    }

    const stayCategories = Array.isArray(step1.stay_category)
      ? step1.stay_category
      : step1.stay_category
        ? [step1.stay_category]
        : [];
    if (registrationType === "registration_plus_stay") {
      if (!stayCategories.length || !step1.package) {
        return res.status(400).json({
          success: false,
          message: "Select a package and at least one outstation category",
        });
      }
    }

    const normalizedStep1 = {
      ...step1,
      registration_type: registrationType,
      supporting_organisation_name:
        step1.membership_type === "non_laa_members" &&
        step1.non_laa_sub_type === "supporting_organisation"
          ? String(step1.supporting_organisation_name).trim()
          : "",
      supporting_organisation_president_name:
        step1.membership_type === "non_laa_members" &&
        step1.non_laa_sub_type === "supporting_organisation"
          ? String(step1.supporting_organisation_president_name).trim()
          : "",
      supporting_organisation_contact_number:
        step1.membership_type === "non_laa_members" &&
        step1.non_laa_sub_type === "supporting_organisation"
          ? String(step1.supporting_organisation_contact_number).trim()
          : "",

      faculty_name:
        step1.membership_type === "students"
          ? String(step1.faculty_name || "").trim()
          : "",
      faculty_number:
        step1.membership_type === "students"
          ? String(step1.faculty_number || "").trim()
          : "", 
          
      stay_category:
        registrationType === "registration_plus_stay" ? stayCategories : [],
      package: registrationType === "registration_plus_stay" ? step1.package : "",
    };

    const price = calculatePrice({
      registration_type: normalizedStep1.registration_type,
      membership_type: normalizedStep1.membership_type,
      non_laa_sub_type: normalizedStep1.non_laa_sub_type,
      stay_category: normalizedStep1.stay_category,
      package: normalizedStep1.package,
      pricing_type: tier,
    });

    if (price === null) {
      return res.status(400).json({
        success: false,
        message: "Invalid pricing combination",
      });
    }

    let coaCertificateData = step1.coa_certificate || null;
    let studentIdData = step1.student_id || null;
    let paymentReceiptData = step2.payment_receipt || null;

    const coaFile = req.files?.coa_certificate?.[0];
    const studentIdFile = req.files?.student_id?.[0];
    const receiptFile = req.files?.payment_receipt?.[0];

    if (coaFile) {
      coaCertificateData = await uploadPublicFile(coaFile, "laf/registrations/coa");
    }
    if (studentIdFile) { // 👈 Add this
      studentIdData = await uploadPublicFile(
        studentIdFile,
        "laf/registrations/student-ids"
      );
    }
    
    if (receiptFile) {
      paymentReceiptData = await uploadPublicFile(receiptFile, "laf/registrations/receipts");
    }

    const registrationPayload = {
      step1: {
        ...normalizedStep1,
        coa_certificate: coaCertificateData,
        student_id: studentIdData,
        pricing_type: tier,
        price,
      },
      step2: {
        ...step2,
        payment_receipt: paymentReceiptData,
        payment_date: step2.payment_date ? new Date(step2.payment_date) : null,
      },
    };

    // FREE → Create registration immediately
    if (price === 0) {
      const doc = await RegistrationModel.create(registrationPayload);

      sendRegistrationConfirmationEmails(doc);

      return res.status(201).json({
        success: true,
        message: "Registration confirmed",
        data: {
          registration: doc,
          payment: null,
        },
      });
    }

    // PAID → Create Razorpay Order first; RegistrationModel is created only after payment succeeds
    let razorpayOrder = null;
    try {
      const receiptId = `reg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      razorpayOrder = await createRazorpayOrder({
        amount: price,
        receipt: receiptId,
        notes: {
          email: step1.email,
          name: step1.full_name,
        },
      });

      await RegistrationPaymentModel.create({
        registrationId: null,
        amount: price,
        razorpay_order_id: razorpayOrder.id,
        status: "created",
        pending_registration: registrationPayload,
      });
    } catch (rzpErr) {
      console.error("════════ RAZORPAY ORDER ERROR ════════");
      console.error("Message:", rzpErr?.message);
      console.error("Status:", rzpErr?.statusCode);
      console.error("Error object:", rzpErr?.error);
      console.error("Full:", JSON.stringify(rzpErr, null, 2));
      console.error("═══════════════════════════════════════");

      return res.status(500).json({
        success: false,
        message: "Failed to initiate payment. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Payment initiated. Please complete payment to confirm registration.",
      data: {
        registration: null,
        payment: {
          key_id: process.env.RAZORPAY_KEY_ID,
          order_id: razorpayOrder.id,
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
          name: "Lucknow Architecture Festival",
          description: "Registration Fee",
          prefill: {
            name: step1.full_name,
            email: step1.email,
            contact: step1.phone,
          },
        },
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
      stay_category,
      fee_type,
      pricing_type,
      from,
      to,
    } = req.query;

    const filter = {};
    const andConditions = [];

    if (search && search.trim()) {
      const rx = new RegExp(search.trim(), "i");
      andConditions.push({
        $or: [
          { "step1.full_name": rx },
          { "step1.email": rx },
          { "step1.phone": rx },
          { "step2.txn_id": rx },
          { "step2.utr_number": rx },
        ],
      });
    }

    if (fee_type === "free") {
      andConditions.push({
        $or: [{ "step1.price": 0 }, { "step1.price": null }],
      });
    } else if (fee_type === "paid") {
      filter["step1.price"] = { $gt: 0 };
    }

    if (andConditions.length > 0) {
      filter.$and = andConditions;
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
    if (stay_category) filter["step1.stay_category"] = stay_category;
    if (pricing_type) filter["step1.pricing_type"] = pricing_type;

    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) {
        const toDate = new Date(to);
        if (!String(to).includes("T")) {
          toDate.setUTCHours(23, 59, 59, 999);
        }
        filter.createdAt.$lte = toDate;
      }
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

    // Commented out: manual payment verification email disabled
    // try {
    //   const { subject, html } = paymentVerifiedEmail(doc);
    //   sendEmail({ to: doc.step1.email, subject, html });
    // } catch (mailErr) {
    //   console.error("Payment verified email error:", mailErr);
    // }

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

    // Commented out: manual payment rejection email disabled
    // try {
    //   const { subject, html } = paymentRejectedEmail(doc);
    //   sendEmail({ to: doc.step1.email, subject, html });
    // } catch (mailErr) {
    //   console.error("Payment rejected email error:", mailErr);
    // }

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

      // Commented out: manual application approval email disabled
      // try {
      //   const { subject, html } = applicationApprovedEmail(doc);
      //   sendEmail({ to: doc.step1.email, subject, html });
      // } catch (mailErr) {
      //   console.error("Application approved email error:", mailErr);
      // }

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

      // Commented out: manual application rejection email disabled
      // try {
      //   const { subject, html } = applicationRejectedEmail(doc);
      //   sendEmail({ to: doc.step1.email, subject, html });
      // } catch (mailErr) {
      //   console.error("Application rejected email error:", mailErr);
      // }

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
      status,
      registration_type,
      membership_type,
      pricing_type,
      from,
      to,
    } = req.query;

    const matchStage = {};

    if (search && search.trim()) {
      const rx = new RegExp(search.trim(), "i");
      matchStage.$or = [
        { "applicantStep1.full_name": rx },
        { "applicantStep1.phone": rx },
        { "applicantStep1.email": rx },
        { razorpay_order_id: rx },
        { razorpay_payment_id: rx },
      ];
    }

    if (status && ["created", "paid", "failed"].includes(status)) {
      matchStage.status = status;
    }
    if (registration_type) {
      matchStage["applicantStep1.registration_type"] = registration_type;
    }
    if (membership_type) {
      matchStage["applicantStep1.membership_type"] = membership_type;
    }
    if (pricing_type) {
      matchStage["applicantStep1.pricing_type"] = pricing_type;
    }

    if (from || to) {
      matchStage.createdAt = {};
      if (from) matchStage.createdAt.$gte = new Date(from);
      if (to) {
        const toDate = new Date(to);
        if (!String(to).includes("T")) {
          toDate.setUTCHours(23, 59, 59, 999);
        }
        matchStage.createdAt.$lte = toDate;
      }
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
      {
        $unwind: {
          path: "$registrationId",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $addFields: {
          applicantStep1: {
            $ifNull: ["$registrationId.step1", "$pending_registration.step1"],
          },
        },
      },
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