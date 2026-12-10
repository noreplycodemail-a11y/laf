import Razorpay from "razorpay";
import crypto from "crypto";

/* ==========================================
   RAZORPAY INSTANCE
========================================== */
export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/* ==========================================
   CREATE ORDER
========================================== */
export const createRazorpayOrder = async ({ amount, receipt, notes }) => {

    console.log("Razorpay Config Check:", {
  keyIdPresent: Boolean(process.env.RAZORPAY_KEY_ID),
  secretPresent: Boolean(process.env.RAZORPAY_KEY_SECRET),
  keyIdPrefix: process.env.RAZORPAY_KEY_ID?.slice(0, 8),
  keyIdLength: process.env.RAZORPAY_KEY_ID?.length,
});
  return razorpay.orders.create({
    amount: Math.round(amount * 100), // ₹ → paise
    currency: "INR",
    receipt: String(receipt).slice(0, 40), // max 40 chars
    notes: notes || {},
  });
};

/* ==========================================
   VERIFY PAYMENT SIGNATURE
========================================== */
export const verifyPaymentSignature = ({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
}) => {
  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  return expected === razorpay_signature;
};

/* ==========================================
   VERIFY WEBHOOK SIGNATURE
========================================== */
export const verifyWebhookSignature = (rawBody, signature) => {
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");

  return expected === signature;
};