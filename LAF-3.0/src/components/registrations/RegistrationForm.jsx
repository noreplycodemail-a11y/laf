import React, { useState, useMemo } from "react";
import Swal from "sweetalert2";
import {
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import Laf_qr from "../../assets/images/laaf_qr.jpeg";

/* ==================== PRICING ==================== */
const pricingTable = {
  registration: {
    laa_members: { early: 0, late: 500 },
    supporting_organisation: { early: 2000, late: 3000 },
    other_architects: { early: 3000, late: 4000 },
    students: { early: 0, late: 200 },
  },
  registration_plus_stay: {
    govt_sponsored_architects: {
      package_a: { early: 10000, late: 12000 },
      package_b: { early: 10000, late: 12000 },
      package_c: { early: 17500, late: 20000 },
    },
    architects: {
      package_a: { early: 3000, late: 4000 },
      package_b: { early: 3000, late: 4000 },
      package_c: { early: 5500, late: 6500 },
    },
    accompanying_partner_spouse: {
      package_a: { early: 3500, late: 4500 },
      package_b: { early: 3500, late: 4500 },
      package_c: { early: 6000, late: 7000 },
    },
    accompanying_child_under_10: {
      package_a: { early: 2000, late: 2000 },
      package_b: { early: 2000, late: 2000 },
      package_c: { early: 3000, late: 3000 },
    },
    accompanying_child_over_10: {
      package_a: { early: 3000, late: 3000 },
      package_b: { early: 3000, late: 3000 },
      package_c: { early: 4500, late: 4500 },
    },
  },
};

const EARLY_BIRD_END = new Date("2026-12-20T23:59:59");
const isEarlyBird = () => new Date() <= EARLY_BIRD_END;

/* ==================== FIELD WRAPPER ==================== */
const Field = ({ label, required, children }) => (
  <div className="flex flex-col gap-1">
    {label && (
      <label className="text-xs font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    {children}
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
const initialFormData = {
  title: "",
  full_name: "",
  email: "",
  phone: "",
  firm_name_and_address: "",
  coa_number: "",
  registration_type: "",
  membership_type: "",
  non_laa_sub_type: "",
  proposer_laa_name: "",
  laa_membership_no: "",
  coa_certificate: null,
  stay_category: "",
  package: "",
  declaration: false,
  utr_number: "",
  payment_date: "",
  bank_name: "",
  txn_id: "",
  payment_receipt: null,
};

const RegistrationForm = () => {
  const [step, setStep] = useState(1);
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const set = (field, value) => {
    setBanner(null);
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const pricingKey = useMemo(() => {
    if (formData.membership_type === "non_laa_members")
      return formData.non_laa_sub_type;
    if (formData.membership_type === "laa_members") return "laa_members";
    if (formData.membership_type === "students") return "students";
    return "";
  }, [formData.membership_type, formData.non_laa_sub_type]);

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
  }, [
    formData.registration_type,
    pricingKey,
    formData.stay_category,
    formData.package,
  ]);

  const isPriceComputed = useMemo(() => {
    if (formData.registration_type === "registration") return !!pricingKey;
    if (formData.registration_type === "registration_plus_stay")
      return !!(formData.stay_category && formData.package);
    return false;
  }, [
    formData.registration_type,
    pricingKey,
    formData.stay_category,
    formData.package,
  ]);

  const isFree = isPriceComputed && price === 0;

  const step1Error = useMemo(() => {
    if (!formData.title) return "Title is required";
    if (!formData.full_name.trim()) return "Full Name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) return "Invalid email";
    if (!formData.phone.trim()) return "Phone is required";
    if (!/^[6-9]\d{9}$/.test(formData.phone.trim()))
      return "Enter a valid 10-digit phone number starting with 6, 7, 8, or 9";
    if (!formData.registration_type) return "Select registration type";
    if (!formData.membership_type) return "Select membership type";
    if (
      formData.membership_type === "non_laa_members" &&
      !formData.non_laa_sub_type
    )
      return "Select non-LAA sub-category";
    if (formData.membership_type === "laa_members") {
      if (!formData.proposer_laa_name.trim())
        return "Proposer LAA Member Name is required";
      if (!formData.laa_membership_no.trim())
        return "LAA Membership No is required";
    }
    if (formData.registration_type === "registration_plus_stay") {
      if (!formData.stay_category) return "Select outstation category";
      if (!formData.package) return "Select package";
    }
    if (!formData.declaration) return "Accept the declaration";
    return null;
  }, [formData]);

  const step2Error = useMemo(() => {
    if (!formData.utr_number.trim()) return "UTR number is required";
    if (!formData.payment_date) return "Payment date is required";
    if (!formData.bank_name.trim()) return "Bank name is required";
    if (!formData.txn_id.trim()) return "Transaction ID is required";
    if (!formData.payment_receipt) return "Payment receipt is required";
    return null;
  }, [formData]);

  const handleNext = () => {
    if (step1Error) {
      setBanner({ type: "error", message: step1Error });
      return;
    }
    setBanner(null);
    setStep(2);
  };

  const handleSubmit = async () => {
    if (loading) return;

    if (step1Error) {
      setBanner({ type: "error", message: step1Error });
      return;
    }

    if (!isFree && step2Error) {
      setBanner({ type: "error", message: step2Error });
      return;
    }

    const apiUrl = import.meta.env.VITE_API_URL;
    if (!apiUrl) {
      setBanner({ type: "error", message: "API URL is not configured." });
      return;
    }

    try {
      setLoading(true);
      setBanner(null);

      const step1Payload = {
        title: formData.title,
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        firm_name_and_address: formData.firm_name_and_address.trim(),
        coa_number: formData.coa_number.trim(),
        registration_type: formData.registration_type,
        membership_type: formData.membership_type,
        non_laa_sub_type: formData.non_laa_sub_type,
        proposer_laa_name: formData.proposer_laa_name.trim(),
        laa_membership_no: formData.laa_membership_no.trim(),
        stay_category: formData.stay_category,
        package: formData.package,
        declaration: formData.declaration,
      };

      const step2Payload = isFree
        ? {}
        : {
            utr_number: formData.utr_number.trim(),
            payment_date: formData.payment_date,
            bank_name: formData.bank_name.trim(),
            txn_id: formData.txn_id.trim(),
          };

      const payload = new FormData();
      payload.append("step1", JSON.stringify(step1Payload));
      payload.append("step2", JSON.stringify(step2Payload));

      if (formData.coa_certificate) {
        payload.append("coa_certificate", formData.coa_certificate);
      }
      if (!isFree && formData.payment_receipt) {
        payload.append("payment_receipt", formData.payment_receipt);
      }

      const response = await fetch(`${apiUrl}/registrations`, {
        method: "POST",
        body: payload,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Registration failed");
      }

      const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: true,
      });

      setFormData(initialFormData);
      setStep(1);
      const successMsg = isFree
        ? "Registered successfully! (Free entry)"
        : "Registered successfully!";
      setBanner({
        type: "success",
        message: successMsg,
      });
      Toast.fire({
        icon: "success",
        title: successMsg,
      });
    } catch (error) {
      const errorMsg =
        error.message || "Something went wrong. Please try again.";
      setBanner({
        type: "error",
        message: errorMsg,
      });
      Swal.fire({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 4000,
        timerProgressBar: true,
        icon: "error",
        title: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-gray-200 rounded-xl shadow-sm bg-white overflow-hidden">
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
            {/* Title + Full Name — 10:90 ratio */}
            <div className="grid grid-cols-[3fr_7fr] gap-2">
              <Field label="Title" required>
                <select
                  value={formData.title}
                  onChange={(e) => set("title", e.target.value)}
                  className={inputCls}
                >
                  <option value="">—</option>
                  <option value="Ar.">Ar.</option>
                  <option value="Prof.">Prof.</option>
                  <option value="Dr.">Dr.</option>
                  <option value="Mr.">Mr.</option>
                  <option value="Mrs.">Mrs.</option>
                </select>
              </Field>
              <Field label="Full Name" required>
                <input
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => set("full_name", e.target.value)}
                  className={inputCls}
                  placeholder="Enter your full name"
                />
              </Field>
            </div>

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
                inputMode="numeric"
                maxLength={10}
                value={formData.phone}
                onChange={(e) => {
                  const digitsOnly = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 10);
                  set("phone", digitsOnly);
                }}
                className={inputCls}
                placeholder="Enter 10-digit mobile number"
              />
            </Field>

            <Field label="Firm Name & Office Address">
              <textarea
                value={formData.firm_name_and_address}
                onChange={(e) => set("firm_name_and_address", e.target.value)}
                className={inputCls}
                rows={2}
                placeholder="Enter firm name and office address (optional)"
              />
            </Field>

            <Field label="COA Number">
              <input
                type="text"
                value={formData.coa_number}
                onChange={(e) => set("coa_number", e.target.value)}
                className={inputCls}
                placeholder="Enter COA Number (optional)"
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
                <option value="registration_plus_stay">
                  Registration + Stay
                </option>
              </select>
            </Field>

            <Field label="Membership Type" required>
              <select
                value={formData.membership_type}
                onChange={(e) => {
                  set("membership_type", e.target.value);
                  set("non_laa_sub_type", "");
                  set("proposer_laa_name", "");
                  set("laa_membership_no", "");
                  set("coa_certificate", null);
                }}
                className={inputCls}
              >
                <option value="">Select Membership Type</option>
                <option value="laa_members">LAA Members</option>
                <option value="non_laa_members">Non-LAA Members</option>
                <option value="students">Students</option>
              </select>
            </Field>

            {formData.membership_type === "non_laa_members" && (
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

            {formData.membership_type === "laa_members" && (
              <>
                <Field label="Proposer LAA Member Name" required>
                  <input
                    type="text"
                    value={formData.proposer_laa_name}
                    onChange={(e) =>
                      set("proposer_laa_name", e.target.value)
                    }
                    className={inputCls}
                    placeholder="Enter proposer LAA member name"
                  />
                </Field>
                <Field label="LAA Membership No" required>
                  <input
                    type="text"
                    value={formData.laa_membership_no}
                    onChange={(e) => set("laa_membership_no", e.target.value)}
                    className={inputCls}
                    placeholder="Enter LAA Membership No"
                  />
                </Field>
                <Field label="COA Certificate">
                  <FileInput
                    label="COA Certificate"
                    file={formData.coa_certificate}
                    onChange={(f) => set("coa_certificate", f)}
                    accept="image/*,application/pdf"
                  />
                </Field>
              </>
            )}

            {formData.registration_type === "registration_plus_stay" && (
              <>
                <Field label="Package for Outstation Architects" required>
                  <select
                    value={formData.stay_category}
                    onChange={(e) => set("stay_category", e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Select Category</option>
                    <option value="govt_sponsored_architects">
                      Govt. Sponsored Architects
                    </option>
                    <option value="architects">Architects</option>
                    <option value="accompanying_partner_spouse">
                      Accompanying Partner / Spouse
                    </option>
                    <option value="accompanying_child_under_10">
                      Accompanying Child (under 10 yrs)
                    </option>
                    <option value="accompanying_child_over_10">
                      Accompanying Child (over 10 yrs)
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
                    <option value="package_c">
                      Package C (20th–23rd Jan)
                    </option>
                  </select>
                </Field>
              </>
            )}

            {isPriceComputed && (
              <Field label="Amount">
                <div
                  className={`px-3 py-2 rounded-md font-bold text-lg ${
                    isFree
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-blue-50 text-blue-700 border border-blue-200"
                  }`}
                >
                  {isFree
                    ? "FREE (Early Bird Offer)"
                    : `₹ ${price.toLocaleString("en-IN")}`}
                </div>
              </Field>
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
                  disabled={!!step1Error || loading}
                  onClick={handleSubmit}
                  className="w-full py-2.5 bg-[#a92200] hover:bg-[#8a1c00] text-white font-bold rounded-md disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-1"
                >
                  <CheckCircle2 size={16} />{" "}
                  {loading ? "Submitting..." : "Register Now"}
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
                disabled={!!step2Error || loading}
                onClick={handleSubmit}
                className="flex-1 py-2.5 bg-[#a92200] hover:bg-[#8a1c00] text-white font-bold rounded-md disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-1"
              >
                <CheckCircle2 size={16} />{" "}
                {loading ? "Submitting..." : "Register Now"}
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