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
  },
  {
    timestamps: true,
    collection: "registrationPayments",
  }
);

registrationPaymentSchema.index({ registrationId: 1 });
registrationPaymentSchema.index({ createdAt: -1 });

const RegistrationPaymentModel = mongoose.model(
  "RegistrationPayment",
  registrationPaymentSchema
);

export default RegistrationPaymentModel;
