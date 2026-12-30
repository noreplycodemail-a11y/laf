import mongoose from "mongoose";

const { Schema } = mongoose;

/* =====================================
   COMMON FILE SCHEMA
===================================== */
const fileSchema = new Schema(
  {
    public_id: { type: String, default: "" },
    public_url: { type: String, default: "" },
    url: { type: String, default: "" },
    name: { type: String, default: "" },
    type: { type: String, default: "" },
  },
  { _id: false }
);

/* =====================================
   STEP 1 — REGISTRATION
===================================== */
const step1Schema = new Schema(
  {
    title: {
      type: String,
      enum: ["Ar.", "Prof.", "Dr.", "Mr.", "Mrs." , "Ms."],
      required: true,
    },
    full_name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email address"],
    },
    phone: { type: String, required: true, trim: true },

    firm_name_and_address: { type: String, default: "", trim: true },
    coa_number: { type: String, default: "", trim: true },

    registration_type: {
      type: String,
      enum: ["registration", "registration_plus_stay"],
      required: true,
    },

    membership_type: {
      type: String,
      enum: ["laa_members", "non_laa_members", "students"],
      required: true,
    },
    non_laa_sub_type: {
      type: String,
      enum: ["supporting_organisation", "other_architects", ""],
      default: "",
    },
    supporting_organisation_name: { type: String, default: "", trim: true },
    supporting_organisation_president_name: {
      type: String,
      default: "",
      trim: true,
    },
    supporting_organisation_contact_number: {
      type: String,
      default: "",
      trim: true,
    },

    proposer_laa_name: { type: String, default: "", trim: true },
    laa_membership_no: { type: String, default: "", trim: true },
    coa_certificate: { type: fileSchema, default: null },
    
    student_id: { type: fileSchema, default: null },
    faculty_name: { type: String, default: "", trim: true },
    faculty_number: { type: String, default: "", trim: true },
    
    stay_category: {
      type: [
        {
          type: String,
          enum: [
            "govt_sponsored_architects",
            "architects",
            "accompanying_partner_spouse",
            "accompanying_child_under_10",
            "accompanying_child_over_10",
          ],
        },
      ],
      default: [],
    },
    package: {
      type: String,
      enum: ["package_a", "package_b", "package_c", "package_d", ""],
      default: "",
    },

    pricing_type: {
      type: String,
      enum: ["early_bird", "standard"],
      required: true,
    },
    price: { type: Number, required: true, min: 0 },

    declaration: { type: Boolean, default: false },
  },
  { _id: false }
);

/* =====================================
   STEP 2 — PAYMENT
===================================== */
const step2Schema = new Schema(
  {
    utr_number: { type: String, default: "", trim: true },
    payment_date: { type: Date, default: null },
    bank_name: { type: String, default: "", trim: true },
    txn_id: { type: String, default: "", trim: true },
    payment_receipt: { type: fileSchema, default: null },
  },
  { _id: false }
);

/* =====================================
   MAIN — REGISTRATION SCHEMA
===================================== */
const registrationSchema = new Schema(
  {
    step1: { type: step1Schema, required: true },
    step2: { type: step2Schema, default: {} },

    // Payment verification
    payment_status: { type: Boolean, default: false },
    payment_status_actionAt: { type: Date, default: null },
    payment_rejection_reason: { type: String, default: "" }, // 🆕

    // Application approval
    application_status: { type: Boolean, default: false },
    application_status_actionAt: { type: Date, default: null },
    rejection_reason: { type: String, default: "" },
  },
  { timestamps: true }
);

registrationSchema.index({ "step1.email": 1 });
registrationSchema.index({ "step1.phone": 1 });
registrationSchema.index({ "step2.txn_id": 1 });
registrationSchema.index({ payment_status: 1 });
registrationSchema.index({ application_status: 1 });
registrationSchema.index({ createdAt: -1 });

const RegistrationModel = mongoose.model(
  "RegistrationModel",
  registrationSchema
);

export default RegistrationModel;