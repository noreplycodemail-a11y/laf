import mongoose from "mongoose";

const { Schema } = mongoose;

const registrationPaymentSchema = new Schema(
  {
    registrationId: {
      type: Schema.Types.ObjectId,
      ref: "RegistrationModel",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    // Razorpay fields
razorpay_order_id: {
  type: String,
  default: null,
},

razorpay_payment_id: {
  type: String,
  default: null,
},

razorpay_signature: {
  type: String,
  default: null,
},

payment_method: {
  type: String,
  default: null,
},
    status: {
      type: String,
      enum: ["created", "paid", "failed", "refunded"],
      default: "created",
    },
    paid_at: { type: Date, default: null },
  },
  {
    timestamps: true,
    collection: "registrationPayments",
  }
);

registrationPaymentSchema.index({ registrationId: 1 });
registrationPaymentSchema.index({ razorpay_order_id: 1 }, { unique: true, sparse: true });
registrationPaymentSchema.index({ razorpay_payment_id: 1 }, { unique: true, sparse: true });
registrationPaymentSchema.index({ createdAt: -1 });

const RegistrationPaymentModel = mongoose.model(
  "RegistrationPayment",
  registrationPaymentSchema
);

export default RegistrationPaymentModel;