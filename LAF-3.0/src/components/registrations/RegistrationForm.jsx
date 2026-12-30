import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink
} from "lucide-react";
import {
  loadRazorpayScript,
  openRazorpayCheckout,
} from "../../utils/razorpay";

/* ==================== PRICING ==================== */
const pricingTable = {
  registration: {
    laa_members: { early: 0, late: 500 },
    supporting_organisation: { early: 2000, late: 3000 },
    other_architects: { early: 3000, late: 4000 },
    students: { early: 0, late: 0 },
  },
  registration_plus_stay: {
    govt_sponsored_architects: {
      package_a: { early: 10000, late: 12000 },
      package_b: { early: 10000, late: 12000 },
      package_c: { early: 17500, late: 20000 },
      package_d: { early: 17500, late: 20000 },
    },
    architects: {
      package_a: { early: 3000, late: 4000 },
      package_b: { early: 3000, late: 4000 },
      package_c: { early: 5500, late: 6500 },
      package_d: { early: 5500, late: 6500 },
    },
    accompanying_partner_spouse: {
      package_a: { early: 3500, late: 4500 },
      package_b: { early: 3500, late: 4500 },
      package_c: { early: 6000, late: 7000 },
      package_d: { early: 6000, late: 7000 },
    },
    accompanying_child_under_10: {
      package_a: { early: 2000, late: 2000 },
      package_b: { early: 2000, late: 2000 },
      package_c: { early: 3000, late: 3000 },
      package_d: { early: 3000, late: 3000 },
    },
    accompanying_child_over_10: {
      package_a: { early: 3000, late: 3000 },
      package_b: { early: 3000, late: 3000 },
      package_c: { early: 4500, late: 4500 },
      package_d: { early: 4500, late: 4500 },
    },
  },
};

const stayCategories = [
  { value: "govt_sponsored_architects", label: "Govt. Sponsored Architects" },
  { value: "architects", label: "Architects" },
  { value: "accompanying_partner_spouse", label: "Accompanying Partner / Spouse" },
  { value: "accompanying_child_under_10", label: "Accompanying Child (under 10 yrs)" },
  { value: "accompanying_child_over_10", label: "Accompanying Child (over 10 yrs)" },
];

const packages = [
  { value: "package_a", label: "Package A (22nd Jan 2027)" },
  { value: "package_b", label: "Package B (23rd Jan 2027)" },
  { value: "package_c", label: "Package C (22nd & 23rd Jan 2027)" },
  { value: "package_d", label: "Package D (23rd & 24th Jan 2027)" },
];

const EARLY_BIRD_END = new Date("2027-01-03T23:59:59.999");
const isEarlyBird = () => new Date() <= EARLY_BIRD_END;

/* ==================== FIELD ==================== */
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
  "w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#a92200]/30 focus:border-[#a92200] bg-white disabled:opacity-60";

/* ==================== FILE INPUT ==================== */
const FileInput = ({ label, file, onChange, accept = "image/*", disabled }) => {
  const inputId = `file-${label.replace(/\s/g, "-")}`;
  return (
    <div>
      <label htmlFor={inputId} className={`block ${disabled ? "pointer-events-none opacity-60" : "cursor-pointer"}`}>
        <div className="flex items-center gap-2 px-3 py-2 border border-dashed border-gray-300 rounded-md hover:border-[#a92200] hover:bg-red-50/30 transition-colors">
          <Upload size={14} className="text-[#a92200]" />
          <span className="flex-1 text-xs text-gray-600 truncate">
            {file?.name || `Upload ${label.toLowerCase()}...`}
          </span>
          {file && !disabled && (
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
        disabled={disabled}
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />
    </div>
  );
};

/* ==================== INITIAL STATE ==================== */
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
  supporting_organisation_name: "",
  supporting_organisation_president_name: "",
  supporting_organisation_contact_number: "",
  proposer_laa_name: "",
  laa_membership_no: "",
  student_id: null,       // <-- Add this
  faculty_name: "",     // <-- Add this
  faculty_number: "",
  coa_certificate: null,
  stay_category: [],
  package: "",
  declaration: false,
};

/* ==================== MAIN ==================== */
const RegistrationForm = () => {
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState(() => {
    try {
      const savedData = sessionStorage.getItem(
        "laf_registration_form"
      );

      return savedData
        ? {
          ...initialFormData,
          ...JSON.parse(savedData),
          coa_certificate: null,
          student_id: null,
        }
        : initialFormData;
    } catch {
      return initialFormData;
    }
  });

  const [pendingPayment, setPendingPayment] = useState(null);

  // Save registration form data
  useEffect(() => {
    try {
      if (formData === initialFormData) {
        sessionStorage.removeItem("laf_registration_form");
        return;
      }

      sessionStorage.setItem(
        "laf_registration_form",
        JSON.stringify({
          ...formData,
          coa_certificate: null,
          student_id: null,
        })
      );
    } catch (error) {
      console.error("Unable to save form data:", error);
    }
  }, [formData]);

  const set = (field, value) => {
    if (loading) return;
    setBanner(null);
    setPendingPayment(null);
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const pricingKey = useMemo(() => {
    if (formData.membership_type === "non_laa_members")
      return formData.non_laa_sub_type;
    if (formData.membership_type === "laa_members") return "laa_members";
    if (formData.membership_type === "students") return "students";
    return "";
  }, [formData.membership_type, formData.non_laa_sub_type]);

  const tier = isEarlyBird() ? "early" : "late";
  const registrationFee = pricingKey
    ? pricingTable.registration[pricingKey]?.[tier] ?? 0
    : 0;
  const stayBreakdown = useMemo(() => {
    if (!formData.package) return [];
    return formData.stay_category.map((category) => ({
      category,
      label: stayCategories.find((item) => item.value === category)?.label || category,
      price:
        pricingTable.registration_plus_stay[category]?.[formData.package]?.[
        tier
        ] ?? 0,
    }));
  }, [formData.package, formData.stay_category, tier]);

  const basePrice = useMemo(() => {
    if (formData.registration_type === "registration") {
      return registrationFee;
    }
    if (formData.registration_type === "registration_plus_stay") {
      const stayTotal = stayBreakdown.reduce((total, item) => total + item.price, 0);
      return (
        stayTotal +
        (formData.membership_type === "non_laa_members" ? registrationFee : 0)
      );
    }
    return 0;
  }, [
    formData.registration_type,
    formData.membership_type,
    registrationFee,
    stayBreakdown,
  ]);

  const gstAmount = useMemo(
    () => (basePrice === 0 ? 0 : Math.round(basePrice * 0.18)),
    [basePrice]
  );

  const price = basePrice + gstAmount;

  const isPriceComputed = useMemo(() => {
    if (formData.registration_type === "registration") return !!pricingKey;
    if (formData.registration_type === "registration_plus_stay")
      return !!(
        formData.package &&
        formData.stay_category.length &&
        (formData.membership_type !== "non_laa_members" || pricingKey)
      );
    return false;
  }, [
    formData.registration_type,
    formData.membership_type,
    pricingKey,
    formData.stay_category,
    formData.package,
  ]);

  const isFree = isPriceComputed && price === 0;

  const validationError = useMemo(() => {
    if (!formData.title) return "Title is required";
    if (!formData.full_name.trim()) return "Full Name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) return "Invalid email";
    if (!formData.phone.trim()) return "Phone is required";
    if (!/^[6-9]\d{9}$/.test(formData.phone.trim()))
      return "Enter a valid 10-digit phone number starting with 6, 7, 8, or 9";
    if (!formData.membership_type) return "Select membership type";
    if (
      formData.membership_type !== "students" &&
      !formData.registration_type
    )
      return "Select registration type";
    if (
      formData.membership_type === "non_laa_members" &&
      !formData.non_laa_sub_type
    )
      return "Select non-LAA sub-category";
    if (
      formData.membership_type === "non_laa_members" &&
      formData.non_laa_sub_type === "supporting_organisation"
    ) {
      if (!formData.supporting_organisation_name.trim())
        return "Name of Supporting Organization is required";
      if (!formData.supporting_organisation_president_name.trim())
        return "Name of President/Gen. Secretary is required";
      if (!/^[6-9]\d{9}$/.test(formData.supporting_organisation_contact_number))
        return "Enter a valid 10-digit Organisation Contact Number starting with 6, 7, 8, or 9";
    }
    if (formData.membership_type === "laa_members") {
      // if (!formData.proposer_laa_name.trim())
      //   return "Proposer LAA Member Name is required";
      if (!formData.laa_membership_no.trim())
        return "LAA Membership No is required";
    }
    if (formData.registration_type === "registration_plus_stay") {
      if (!formData.package) return "Select package";
      if (!formData.stay_category.length)
        return "Select at least one outstation category";
    }
    if (!formData.declaration) return "Accept the declaration";
    return null;
  }, [formData]);

  /* ============ BUILD FORMDATA ============ */
  const buildFormData = () => {
    const step1Payload = {
      title: formData.title,
      full_name: formData.full_name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      firm_name_and_address: formData.firm_name_and_address.trim(),
      coa_number: formData.coa_number.trim(),
      registration_type:
        formData.membership_type === "students"
          ? "registration"
          : formData.registration_type,
      membership_type: formData.membership_type,
      non_laa_sub_type: formData.non_laa_sub_type,
      supporting_organisation_name:
        formData.supporting_organisation_name.trim(),
      supporting_organisation_president_name:
        formData.supporting_organisation_president_name.trim(),
      supporting_organisation_contact_number:
        formData.supporting_organisation_contact_number,
      proposer_laa_name: formData.proposer_laa_name.trim(),
      laa_membership_no: formData.laa_membership_no.trim(),
      faculty_name: formData.faculty_name.trim(),     // <-- Add this
      faculty_number: formData.faculty_number.trim(),
      stay_category: formData.stay_category,
      package: formData.package,
      declaration: formData.declaration,
    };

    const fd = new FormData();
    fd.append("step1", JSON.stringify(step1Payload));
    if (formData.coa_certificate) {
      fd.append("coa_certificate", formData.coa_certificate);
    }
    if (formData.student_id) {                // <-- Add this
      fd.append("student_id", formData.student_id);
    }
    return fd;
  };

  /* ============ OPEN RAZORPAY ============ */
  const openRazorpayModal = (payment) => {
    openRazorpayCheckout({
      order: payment,
      userInfo: {
        name: formData.full_name,
        email: formData.email,
        contact: formData.phone,
      },
      onSuccess: async (response) => {
        try {
          setLoading(true);
          const verifyRes = await fetch(
            `${import.meta.env.VITE_API_URL}/registrations/verify-payment`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            }
          );
          const verifyData = await verifyRes.json();

          if (verifyData.success) {
            setPendingPayment(null);
            setBanner(null);

            sessionStorage.removeItem("laf_registration_form");
            setFormData(initialFormData);
            Swal.fire({
              toast: true,
              position: "top-end",
              showConfirmButton: false,
              timer: 3500,
              timerProgressBar: true,
              icon: "success",
              title: "Registration successful!",
            });
          } else {
            setBanner({
              type: "error",
              message: verifyData.message || "Payment verification failed.",
            });
          }
        } catch (err) {
          setBanner({
            type: "error",
            message: "Payment verification failed. Please contact support.",
          });
        } finally {
          setLoading(false);
        }
      },
      onFailure: (response) => {
        setBanner({
          type: "error",
          message:
            response?.error?.description ||
            "Payment failed. Please try again.",
        });
      },
      onDismiss: () => {
        setBanner({
          type: "warning",
          message:
            "Payment cancelled. Click 'Retry Payment' to complete your registration.",
        });
      },
    });
  };

  /* ============ SUBMIT ============ */
  const handleSubmit = async () => {
    if (loading) return;

    if (validationError) {
      setBanner({ type: "error", message: validationError });
      return;
    }

    // Retry — pending payment
    if (pendingPayment && price === 0) {
      setPendingPayment(null);
    }

    if (pendingPayment && price > 0) {
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        setBanner({
          type: "error",
          message: "Failed to load payment gateway. Please try again.",
        });
        return;
      }
      openRazorpayModal(pendingPayment);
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

      const response = await fetch(`${apiUrl}/registrations`, {
        method: "POST",
        body: buildFormData(),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Registration failed");
      }

      const { payment } = result.data;

      // FREE — done
      if (!payment) {
        sessionStorage.removeItem("laf_registration_form");
        setFormData(initialFormData);
        Swal.fire({
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3500,
          timerProgressBar: true,
          icon: "success",
          title: "Registration successful!",
        });
        return;
      }

      // PAID — open Razorpay
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        setBanner({
          type: "error",
          message: "Failed to load payment gateway. Please try again.",
        });
        return;
      }

      setPendingPayment(payment);
      openRazorpayModal(payment);
    } catch (error) {
      const errorMsg =
        error.message || "Something went wrong. Please try again.";
      setBanner({ type: "error", message: errorMsg });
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

  /* ============ FORM ============ */
  return (
    <div className="border border-gray-200 rounded-xl shadow-sm bg-white overflow-hidden">
      <div className="bg-[#a92200] px-4 py-3">
        <h2 className="text-white font-bold text-sm">Registration</h2>
      </div>

      <div className="p-5">
        {banner && (
          <div
            className={`mb-4 flex items-start gap-2 px-3 py-2 rounded-md text-xs font-medium ${banner.type === "error"
              ? "bg-red-50 text-red-700 border border-red-200"
              : banner.type === "warning"
                ? "bg-amber-50 text-amber-800 border border-amber-200"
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

        <div className="space-y-3">
          {/* Title + Full Name */}
          <div className="grid grid-cols-[3fr_7fr] gap-2">
            <Field label="Title" required>
              <select
                value={formData.title}
                onChange={(e) => set("title", e.target.value)}
                className={inputCls}
                disabled={loading}
              >
                <option value="">—</option>
                <option value="Ar.">Ar.</option>
                <option value="Prof.">Prof.</option>
                <option value="Dr.">Dr.</option>
                <option value="Mr.">Mr.</option>
                <option value="Mrs.">Mrs.</option>
                <option value="Ms.">Ms.</option>
              </select>
            </Field>
            <Field label="Full Name" required>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) => set("full_name", e.target.value)}
                className={inputCls}
                placeholder="Enter your full name"
                disabled={loading}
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
              disabled={loading}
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
              disabled={loading}
            />
          </Field>

          <Field label="Membership Type" required>
            <select
              value={formData.membership_type}
              onChange={(e) => {
                const membershipType = e.target.value;
                setFormData((prev) => ({
                  ...prev,
                  membership_type: membershipType,
                  registration_type:
                    membershipType === "students" ? "registration" : "",
                  stay_category: [],
                  package: "",
                  non_laa_sub_type: "",
                  supporting_organisation_name: "",
                  supporting_organisation_president_name: "",
                  supporting_organisation_contact_number: "",
                  proposer_laa_name: "",
                  laa_membership_no: "",
                  student_id: null,       // <-- Add this
                  faculty_name: "",     // <-- Add this
                  faculty_number: "",
                  coa_certificate: null,
                }));
                setBanner(null);
                setPendingPayment(null);
              }}
              className={inputCls}
              disabled={loading}
            >
              <option value="">Select Membership Type</option>
              <option value="laa_members">LAA Members</option>
              <option value="non_laa_members">Non-LAA Members</option>
              <option value="students">Students</option>
            </select>

            {formData.membership_type === "students" && (
              <div className="flex items-start gap-2 mt-1 px-2.5 py-2
                  bg-orange-50 border border-orange-200 rounded-md">
                <AlertCircle
                  size={14}
                  className="text-[#a92200] shrink-0 mt-0.5"
                />
                <p className="text-[11px] text-[#a92200] leading-relaxed">
                  <span className="font-bold">Note:</span>{" "}
                  Only for undergraduate students of architecture.
                </p>
              </div>
            )}

          </Field>


          {formData.membership_type && (
            <>

              {formData.membership_type === "laa_members" && (
                <>
                  {/* <Field label="Proposer LAA Member Name" required>
                  <input
                    type="text"
                    value={formData.proposer_laa_name}
                    onChange={(e) => set("proposer_laa_name", e.target.value)}
                    className={inputCls}
                    placeholder="Enter proposer LAA member name"
                    disabled={loading}
                  />
                </Field> */}
                  {/* LAA Membership Number */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between flex-wrap gap-1">

                      <label
                        htmlFor="laa_membership_no"
                        className="text-xs font-semibold text-gray-700"
                      >
                        LAA Membership No. <span className="text-red-500">*</span>
                      </label>

                      <Link
                        to="/laa-membership"
                        className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#a92200] hover:underline"
                      >
                        Know your Membership Number?
                        <ExternalLink size={11} />
                      </Link>

                    </div>

                    <input
                      id="laa_membership_no"
                      type="text"
                      value={formData.laa_membership_no}
                      onChange={(e) => set("laa_membership_no", e.target.value)}
                      className={inputCls}
                      placeholder="Enter LAA Membership No"
                      disabled={loading}
                      required
                    />
                  </div>
                  {/* <Field label="COA Certificate">
                <FileInput
                  label="COA Certificate"
                  file={formData.coa_certificate}
                  onChange={(f) => set("coa_certificate", f)}
                  accept="image/*,application/pdf"
                  disabled={loading}
                />
              </Field> */}
                </>
              )}

              {formData.membership_type === "non_laa_members" && (
                <Field label="Non-LAA Type" required>
                  <select
                    value={formData.non_laa_sub_type}
                    onChange={(e) => {
                      const subType = e.target.value;
                      setFormData((prev) => ({
                        ...prev,
                        non_laa_sub_type: subType,
                        ...(subType === "supporting_organisation"
                          ? {}
                          : {
                            supporting_organisation_name: "",
                            supporting_organisation_president_name: "",
                            supporting_organisation_contact_number: "",
                          }),
                      }));
                      setBanner(null);
                      setPendingPayment(null);
                    }}
                    className={inputCls}
                    disabled={loading}
                  >
                    <option value="">Select Sub-Category</option>
                    <option value="supporting_organisation">
                      Supporting Organisation
                    </option>
                    <option value="other_architects">Other Architects</option>
                  </select>
                </Field>
              )}

              {formData.membership_type === "non_laa_members" &&
                formData.non_laa_sub_type === "supporting_organisation" && (
                  <>
                    <Field label="Name of Supporting Organization" required>
                      <input
                        type="text"
                        value={formData.supporting_organisation_name}
                        onChange={(e) =>
                          set("supporting_organisation_name", e.target.value)
                        }
                        className={inputCls}
                        placeholder="Enter supporting organization name"
                        disabled={loading}
                      />
                    </Field>
                    <Field label="Name of President/Gen. Secretary" required>
                      <input
                        type="text"
                        value={formData.supporting_organisation_president_name}
                        onChange={(e) =>
                          set(
                            "supporting_organisation_president_name",
                            e.target.value
                          )
                        }
                        className={inputCls}
                        placeholder="Enter President/Gen. Secretary name"
                        disabled={loading}
                      />
                    </Field>
                    <Field label="President/Gen. Secretary Contact No." required>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={formData.supporting_organisation_contact_number}
                        onChange={(e) => {
                          const digitsOnly = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);
                          set(
                            "supporting_organisation_contact_number",
                            digitsOnly
                          );
                        }}
                        className={inputCls}
                        placeholder="Enter 10-digit mobile number"
                        disabled={loading}
                      />
                    </Field>
                  </>
                )}

              {formData.membership_type === "students" && (
                <>
                  <Field label="Student ID">
                    <FileInput
                      label="Student ID"
                      file={formData.student_id}
                      onChange={(f) => set("student_id", f)}
                      accept="image/*,application/pdf"
                      disabled={loading}
                    />
                  </Field>

                  <Field label="Faculty Reference Name (Must Be an LAA Member)">
                    <input
                      type="text"
                      value={formData.faculty_name}
                      onChange={(e) => set("faculty_name", e.target.value)}
                      className={inputCls}
                      placeholder="Enter faculty reference name"
                      disabled={loading}
                    />
                  </Field>

                  <Field label="Faculty Number">
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={formData.faculty_number}
                      onChange={(e) => {
                        const digitsOnly = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);
                        set("faculty_number", digitsOnly);
                      }}
                      className={inputCls}
                      placeholder="Enter 10-digit faculty contact number"
                      disabled={loading}
                    />
                  </Field>
                </>
              )}


              <Field
                label={`${formData.membership_type === "students"
                    ? "College Name & Address"
                    : "Firm Name & Address"
                  }`}
              >
                <textarea
                  value={formData.firm_name_and_address}
                  onChange={(e) => set("firm_name_and_address", e.target.value)}
                  className={inputCls}
                  rows={2}
                  placeholder={
                    formData.membership_type === "students"
                      ? "Enter college name and address (optional)"
                      : "Enter firm name and office address (optional)"
                  }
                  disabled={loading}
                />
              </Field>

              {/* {formData.membership_type != "students" && (
                <Field label="COA Number">
                  <input
                    type="text"
                    value={formData.coa_number}
                    onChange={(e) => set("coa_number", e.target.value)}
                    className={inputCls}
                    placeholder="Enter COA Number (optional)"
                    disabled={loading}
                  />
                </Field>)
              } */}
            </>
          )}

          {formData.membership_type !== "students" && (
            <Field label="Registration Type" required>
              <select
                value={formData.registration_type}
                onChange={(e) => {
                  set("registration_type", e.target.value);
                  set("stay_category", []);
                  set("package", "");
                }}
                className={inputCls}
                disabled={loading || !formData.membership_type}
              >
                <option value="">Select Registration Type</option>
                <option value="registration">Registration Only</option>
                <option value="registration_plus_stay">
                  Registration + Stay
                </option>
              </select>
            </Field>
          )}

          {formData.registration_type === "registration_plus_stay" && (
            <>
              <Field label="Package" required>
                <select
                  value={formData.package}
                  onChange={(e) => set("package", e.target.value)}
                  className={inputCls}
                  disabled={loading}
                >
                  <option value="">Select Package</option>
                  {packages.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Package for Outstation Architects" required>
                <div
                  className={`space-y-2 rounded-md border border-gray-300 p-3 ${!formData.package ? "opacity-60" : ""
                    }`}
                >
                  {!formData.package && (
                    <p className="text-xs text-gray-500">
                      Select a package first.
                    </p>
                  )}
                  {stayCategories.map((item) => (
                    <label
                      key={item.value}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <input
                        type="checkbox"
                        checked={formData.stay_category.includes(item.value)}
                        onChange={(e) => {
                          const selectedCategories = e.target.checked
                            ? [...formData.stay_category, item.value]
                            : formData.stay_category.filter(
                              (category) => category !== item.value
                            );
                          set("stay_category", selectedCategories);
                        }}
                        className="mt-0.5 accent-[#a92200]"
                        disabled={loading || !formData.package}
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </Field>
            </>
          )}

          {isPriceComputed && (
            <Field label="Amount">
              <div
                className={`px-3 py-2 rounded-md font-bold text-lg ${isFree
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-blue-50 text-blue-700 border border-blue-200"
                  }`}
              >
                {isFree ? (
                  "FREE (Early Bird Offer)"
                ) : (
                  <div className="space-y-1">
                    {formData.registration_type === "registration_plus_stay" &&
                      stayBreakdown.map((item) => (
                        <div
                          key={item.category}
                          className="flex justify-between gap-3 text-xs font-normal"
                        >
                          <span>{item.label}</span>
                          <span>₹ {item.price.toLocaleString("en-IN")}</span>
                        </div>
                      ))}
                    {formData.registration_type === "registration_plus_stay" &&
                      formData.membership_type === "non_laa_members" && (
                        <div className="flex justify-between gap-3 text-xs font-normal">
                          <span>Non-LAA registration fee (once)</span>
                          <span>
                            ₹ {registrationFee.toLocaleString("en-IN")}
                          </span>
                        </div>
                      )}
                    {formData.registration_type === "registration" && (
                      <div className="flex justify-between gap-3 text-xs font-normal">
                        <span>Registration fee</span>
                        <span>₹ {basePrice.toLocaleString("en-IN")}</span>
                      </div>
                    )}
                    <div className="flex justify-between gap-3 border-t border-blue-200 pt-1 text-xs font-normal">
                      <span>Subtotal</span>
                      <span>₹ {basePrice.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between gap-3 text-xs font-normal">
                      <span>GST (18%)</span>
                      <span>₹ {gstAmount.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between gap-3 border-t border-blue-200 pt-1">
                      <span>Total including GST</span>
                      <span>₹ {price.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                )}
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
              disabled={loading}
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
            <button
              type="button"
              disabled={!!validationError || loading}
              onClick={handleSubmit}
              className="w-full py-2.5 bg-[#a92200] hover:bg-[#8a1c00] text-white font-bold rounded-md disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Processing...
                </>
              ) : pendingPayment ? (
                <>Retry Payment</>
              ) : isFree ? (
                <>
                  <CheckCircle2 size={16} /> Register Now
                </>
              ) : isPriceComputed ? (
                <>Proceed to Payment — ₹ {price.toLocaleString("en-IN")}</>
              ) : (
                <>Proceed</>
              )}
            </button>
            {validationError && (
              <p className="text-[11px] text-red-500 mt-1.5 text-center">
                ⚠ {validationError}
              </p>
            )}
          </div>
        </div>
      </div>
    </div >
  );
};

export default RegistrationForm;