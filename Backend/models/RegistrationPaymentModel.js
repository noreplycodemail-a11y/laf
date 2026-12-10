import mongoose from "mongoose";

const { Schema } = mongoose;

const registrationPaymentSchema = new Schema(
  {
    registrationId: {
      type: Schema.Types.ObjectId,
      ref: "RegistrationModel",
      default: null,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    // Deferred registration payload stored until payment succeeds
    pending_registration: {
      type: Schema.Types.Mixed,
      default: null,
    },

    // Razorpay fields
    razorpay_order_id: {
      type: String,
      default: undefined,
    },

    razorpay_payment_id: {
      type: String,
      default: undefined,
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
      enum: ["created", "processing", "paid", "failed", "refunded"],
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
registrationPaymentSchema.index(
  { razorpay_order_id: 1 },
  {
    unique: true,
    partialFilterExpression: { razorpay_order_id: { $type: "string" } },
  }
);
registrationPaymentSchema.index(
  { razorpay_payment_id: 1 },
  {
    unique: true,
    partialFilterExpression: { razorpay_payment_id: { $type: "string" } },
  }
);
registrationPaymentSchema.index({ createdAt: -1 });

const RegistrationPaymentModel = mongoose.model(
  "RegistrationPayment",
  registrationPaymentSchema
);

export default RegistrationPaymentModel;