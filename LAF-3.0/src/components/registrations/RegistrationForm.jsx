import React, { useState, useMemo } from "react";
import { Upload, X, CheckCircle2, AlertCircle, ChevronRight, ChevronLeft } from "lucide-react";
import Laf_qr from "../../assets/images/laaf_qr.jpeg"

/* ==================== PRICING ==================== */
const pricingTable = {
  registration: {
    laa_members: { early: 0, late: 500 },
    supporting_organisation: { early: 2000, late: 3000 },
    other_architects: { early: 3000, late: 4000 },
    students: { early: 0, late: 200 },
  },
  registration_plus_stay: {
    architects: {
      package_a: { early: 3000, late: 4000 },
      package_b: { early: 3000, late: 4000 },
      package_c: { early: 5000, late: 6000 },
    },
    engineer_other_industry_professionals: {
      package_a: { early: 10000, late: 12000 },
      package_b: { early: 10000, late: 12000 },
      package_c: { early: 17500, late: 20000 },
    },
    accompanying_partner_spouse: {
      package_a: { early: 3500, late: 4500 },
      package_b: { early: 3500, late: 4500 },
      package_c: { early: 5500, late: 6500 },
    },
    accompanying_child: {
      package_a: { early: 1500, late: 1500 },
      package_b: { early: 1500, late: 1500 },
      package_c: { early: 2500, late: 2500 },
    },
  },
};

const EARLY_BIRD_END = new Date("2026-12-20T23:59:59");
const isEarlyBird = () => new Date() <= EARLY_BIRD_END;

/* ==================== FIELD WRAPPER ==================== */
const Field = ({ label, required, children, error }) => (
  <div className="flex flex-col gap-1">
    {label && (
      <label className="text-xs font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    {children}
    {error && (
      <span className="text-[10px] text-red-500 flex items-center gap-1">
        <AlertCircle size={10} /> {error}
      </span>
    )}
  </div>
);

const inputCls =
  "w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#a92200]/30 focus:border-[#a92200] bg-white";

/* ==================== FILE INPUT ==================== */
const FileInput = ({ label, file, onChange, accept = "image/*" }) => {
  const inputId = `file-${label.replace(/\s/g, "-")}`;
  return (
    <div>
      <label htmlFor={inputId} className="block cursor-pointer">
        <div className="flex items-center gap-2 px-3 py-2 border border-dashed border-gray-300 rounded-md hover:border-[#a92200] hover:bg-red-50/30 transition-colors">
          <Upload size={14} className="text-[#a92200]" />
          <span className="flex-1 text-xs text-gray-600 truncate">
            {file?.name || `Choose ${label.toLowerCase()}...`}
          </span>
          {file && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onChange(null);
              }}
              className="p-0.5 hover:bg-red-100 rounded"
            >
              <X size={12} className="text-red-500" />
            </button>
          )}
        </div>
      </label>
      <input
        id={inputId}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />
    </div>
  );
};

/* ==================== MAIN ==================== */
const RegistrationForm = () => {
  const [step, setStep] = useState(1);
  const [banner, setBanner] = useState(null);
  const [formData, setFormData] = useState({
    photograph: null,
    name: "",
    email: "",
    phone: "",
    residential_address: "",
    registration_type: "",
    category: "",
    non_laa_sub_type: "",
    coa_number: "",
    coa_file: null,
    stay_category: "",
    package: "",
    declaration: false,
    utr_number: "",
    payment_date: "",
    bank_name: "",
    txn_id: "",
    payment_receipt: null,
  });

  const set = (field, value) => {
    setBanner(null);
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  /* ---------- Pricing key ---------- */
  const pricingKey = useMemo(() => {
    if (formData.category === "non_laa_members") return formData.non_laa_sub_type;
    if (formData.category === "laa_members") return "laa_members";
    if (formData.category === "students") return "students";
    return "";
  }, [formData.category, formData.non_laa_sub_type]);

  /* ---------- Price ---------- */
  const price = useMemo(() => {
    if (formData.registration_type === "registration") {
      if (!pricingKey) return 0;
      const e = pricingTable.registration[pricingKey];
      if (!e) return 0;
      return isEarlyBird() ? e.early : e.late;
    }
    if (formData.registration_type === "registration_plus_stay") {
      if (!formData.stay_category || !formData.package) return 0;
      const e =
        pricingTable.registration_plus_stay[formData.stay_category]?.[
          formData.package
        ];
      if (!e) return 0;
      return isEarlyBird() ? e.early : e.late;
    }
    return 0;
  }, [formData.registration_type, pricingKey, formData.stay_category, formData.package]);

  const isPriceComputed = useMemo(() => {
    if (formData.registration_type === "registration") return !!pricingKey;
    if (formData.registration_type === "registration_plus_stay")
      return !!(formData.stay_category && formData.package);
    return false;
  }, [formData.registration_type, pricingKey, formData.stay_category, formData.package]);

  const isFree = isPriceComputed && price === 0;

  /* ---------- Step 1 Validation ---------- */
  const step1Error = useMemo(() => {
    if (!formData.photograph) return "Photograph is required";
    if (!formData.name.trim()) return "Full Name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) return "Invalid email";
    if (!formData.phone.trim()) return "Phone is required";
    if (!formData.residential_address.trim()) return "Address is required";
    if (!formData.registration_type) return "Select registration type";
    if (!formData.category) return "Select category";
    if (formData.category === "non_laa_members" && !formData.non_laa_sub_type)
      return "Select non-LAA sub-category";
    if (formData.category === "laa_members") {
      if (!formData.coa_number.trim()) return "COA Number is required";
      if (!formData.coa_file) return "COA Certificate is required";
    }
    if (formData.registration_type === "registration_plus_stay") {
      if (!formData.stay_category) return "Select stay category";
      if (!formData.package) return "Select package";
    }
    if (!formData.declaration) return "Accept the declaration";
    return null;
  }, [formData]);

  /* ---------- Step 2 Validation ---------- */
  const step2Error = useMemo(() => {
    if (!formData.utr_number.trim()) return "UTR number is required";
    if (!formData.payment_date) return "Payment date is required";
    if (!formData.bank_name.trim()) return "Bank name is required";
    if (!formData.txn_id.trim()) return "Transaction ID is required";
    if (!formData.payment_receipt) return "Payment receipt is required";
    return null;
  }, [formData]);

  /* ---------- Handlers ---------- */
  const handleNext = () => {
    if (step1Error) {
      setBanner({ type: "error", message: step1Error });
      return;
    }
    setBanner(null);
    setStep(2);
  };

  const handleSubmit = () => {
    if (isFree) {
      if (step1Error) {
        setBanner({ type: "error", message: step1Error });
        return;
      }
      console.log("FREE SUBMIT:", { ...formData, price });
      setBanner({ type: "success", message: "Registered successfully! (Free entry)" });
      return;
    }
    if (step2Error) {
      setBanner({ type: "error", message: step2Error });
      return;
    }
    console.log("PAID SUBMIT:", { ...formData, price });
    setBanner({ type: "success", message: "Registered successfully!" });
  };

  /* ==================== RENDER ==================== */
  return (
    <div className="border border-gray-200 rounded-xl shadow-sm bg-white overflow-hidden">
      {/* Step nav */}
      <div className="flex border-b border-gray-200">
        <button
          type="button"
          className={`flex-1 py-3 text-sm font-bold transition-colors ${
            step === 1 ? "bg-[#a92200] text-white" : "bg-gray-50 text-gray-600"
          }`}
        >
          Step 1: Registration
        </button>
        <button
          type="button"
          onClick={() => !isFree && setStep(2)}
          disabled={isFree || step === 1}
          className={`flex-1 py-3 text-sm font-bold transition-colors ${
            step === 2 ? "bg-[#a92200] text-white" : "bg-gray-50 text-gray-600"
          } ${isFree ? "opacity-40 cursor-not-allowed" : ""}`}
        >
          Step 2: Payment
        </button>
      </div>

      <div className="p-5">
        {/* Top banner (error / success) */}
        {banner && (
          <div
            className={`mb-4 flex items-start gap-2 px-3 py-2 rounded-md text-xs font-medium ${
              banner.type === "error"
                ? "bg-red-50 text-red-700 border border-red-200"
                : "bg-green-50 text-green-700 border border-green-200"
            }`}
          >
            {banner.type === "error" ? (
              <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
            ) : (
              <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" />
            )}
            <span>{banner.message}</span>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-3">
            <Field label="Upload Your Photo" required>
              <FileInput
                label="Photo"
                file={formData.photograph}
                onChange={(f) => set("photograph", f)}
                accept="image/*"
              />
            </Field>

            <Field label="Full Name" required>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => set("name", e.target.value)}
                className={inputCls}
                placeholder="Enter your full name"
              />
            </Field>
            <Field label="Email" required>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => set("email", e.target.value)}
                className={inputCls}
                placeholder="Enter your email"
              />
            </Field>
            <Field label="Phone Number" required>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => set("phone", e.target.value)}
                className={inputCls}
                placeholder="Enter your phone number"
              />
            </Field>
            <Field label="Residential Address" required>
              <textarea
                value={formData.residential_address}
                onChange={(e) => set("residential_address", e.target.value)}
                className={inputCls}
                rows={2}
                placeholder="Enter your address"
              />
            </Field>

            <Field label="Registration Type" required>
              <select
                value={formData.registration_type}
                onChange={(e) => {
                  set("registration_type", e.target.value);
                  set("stay_category", "");
                  set("package", "");
                }}
                className={inputCls}
              >
                <option value="">Select Registration Type</option>
                <option value="registration">Registration Only</option>
                <option value="registration_plus_stay">Registration + Stay</option>
              </select>
            </Field>

            {formData.registration_type && (
              <>
                <Field label="Category" required>
                  <select
                    value={formData.category}
                    onChange={(e) => {
                      set("category", e.target.value);
                      set("non_laa_sub_type", "");
                      set("coa_number", "");
                      set("coa_file", null);
                    }}
                    className={inputCls}
                  >
                    <option value="">Select Category</option>
                    <option value="laa_members">LAA Members</option>
                    <option value="non_laa_members">Non-LAA Members</option>
                    <option value="students">Students</option>
                  </select>
                </Field>

                {formData.category === "non_laa_members" && (
                  <Field label="Non-LAA Type" required>
                    <select
                      value={formData.non_laa_sub_type}
                      onChange={(e) => set("non_laa_sub_type", e.target.value)}
                      className={inputCls}
                    >
                      <option value="">Select Sub-Category</option>
                      <option value="supporting_organisation">
                        Supporting Organisation
                      </option>
                      <option value="other_architects">Other Architects</option>
                    </select>
                  </Field>
                )}

                {formData.category === "laa_members" && (
                  <>
                    <Field label="COA Number" required>
                      <input
                        type="text"
                        value={formData.coa_number}
                        onChange={(e) => set("coa_number", e.target.value)}
                        className={inputCls}
                        placeholder="Enter COA Number"
                      />
                    </Field>
                    <Field label="COA Certificate" required>
                      <FileInput
                        label="COA Certificate"
                        file={formData.coa_file}
                        onChange={(f) => set("coa_file", f)}
                        accept="image/*,application/pdf"
                      />
                    </Field>
                  </>
                )}

                {formData.registration_type === "registration_plus_stay" && (
                  <>
                    <Field label="Stay Category" required>
                      <select
                        value={formData.stay_category}
                        onChange={(e) => set("stay_category", e.target.value)}
                        className={inputCls}
                      >
                        <option value="">Select Stay Category</option>
                        <option value="architects">Architects</option>
                        <option value="engineer_other_industry_professionals">
                          Engineer / Other Industry Professionals
                        </option>
                        <option value="accompanying_partner_spouse">
                          Accompanying Partner / Spouse
                        </option>
                        <option value="accompanying_child">
                          Accompanying Child (Under 12 yrs)
                        </option>
                      </select>
                    </Field>
                    <Field label="Package" required>
                      <select
                        value={formData.package}
                        onChange={(e) => set("package", e.target.value)}
                        className={inputCls}
                      >
                        <option value="">Select Package</option>
                        <option value="package_a">Package A (20th Jan)</option>
                        <option value="package_b">Package B (21st Jan)</option>
                        <option value="package_c">Package C (20th–23rd Jan)</option>
                      </select>
                    </Field>
                  </>
                )}

                <Field label="Amount">
                  <div
                    className={`px-3 py-2 rounded-md font-bold text-lg ${
                      isFree
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-blue-50 text-blue-700 border border-blue-200"
                    }`}
                  >
                    {!isPriceComputed
                      ? "— Select all options to see price —"
                      : isFree
                      ? "FREE (Early Bird Offer)"
                      : `₹ ${price.toLocaleString("en-IN")}`}
                  </div>
                </Field>
              </>
            )}

            <div className="flex items-start gap-2 pt-2">
              <input
                type="checkbox"
                id="declaration"
                checked={formData.declaration}
                onChange={(e) => set("declaration", e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#a92200] cursor-pointer"
              />
              <label
                htmlFor="declaration"
                className="text-xs text-gray-700 cursor-pointer"
              >
                I declare that the contents are true and correct to the best of
                my knowledge. <span className="text-red-500">*</span>
              </label>
            </div>

            <div className="pt-3">
              {isFree ? (
                <button
                  type="button"
                  disabled={!!step1Error}
                  onClick={handleSubmit}
                  className="w-full py-2.5 bg-[#a92200] hover:bg-[#8a1c00] text-white font-bold rounded-md disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-1"
                >
                  <CheckCircle2 size={16} /> Register Now
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!!step1Error}
                  onClick={handleNext}
                  className="w-full py-2.5 bg-[#a92200] hover:bg-[#8a1c00] text-white font-bold rounded-md disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-1"
                >
                  Next <ChevronRight size={16} />
                </button>
              )}
              {step1Error && (
                <p className="text-[11px] text-red-500 mt-1.5 text-center">
                  ⚠ {step1Error}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <h3 className="text-center font-bold text-gray-800 text-base">
              Scan & Pay
            </h3>

            <div className="text-center py-2">
              <img
                src={Laf_qr}
                alt="Payment QR"
                className="mx-auto max-w-[200px] rounded border border-gray-200"
              />
            </div>

            <Field label="UTR / Cheque Number" required>
              <input
                type="text"
                value={formData.utr_number}
                onChange={(e) => set("utr_number", e.target.value)}
                className={inputCls}
                placeholder="Enter UTR / Cheque number"
              />
            </Field>
            <Field label="Payment Date" required>
              <input
                type="date"
                value={formData.payment_date}
                onChange={(e) => set("payment_date", e.target.value)}
                className={inputCls}
              />
            </Field>
            <Field label="Bank Name" required>
              <input
                type="text"
                value={formData.bank_name}
                onChange={(e) => set("bank_name", e.target.value)}
                className={inputCls}
                placeholder="Name of Bank"
              />
            </Field>
            <Field label="Transaction ID" required>
              <input
                type="text"
                value={formData.txn_id}
                onChange={(e) => set("txn_id", e.target.value)}
                className={inputCls}
                placeholder="Enter transaction ID"
              />
            </Field>
            <Field label="Payment Receipt" required>
              <FileInput
                label="Payment Receipt"
                file={formData.payment_receipt}
                onChange={(f) => set("payment_receipt", f)}
                accept="image/*,application/pdf"
              />
            </Field>

            <div className="flex gap-2 pt-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 border border-gray-300 text-gray-700 font-bold rounded-md hover:bg-gray-50 transition-colors flex items-center gap-1 text-sm"
              >
                <ChevronLeft size={14} /> Back
              </button>
              <button
                type="button"
                disabled={!!step2Error}
                onClick={handleSubmit}
                className="flex-1 py-2.5 bg-[#a92200] hover:bg-[#8a1c00] text-white font-bold rounded-md disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-1"
              >
                <CheckCircle2 size={16} /> Register Now
              </button>
            </div>
            {step2Error && (
              <p className="text-[11px] text-red-500 mt-1.5 text-center">
                ⚠ {step2Error}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistrationForm;