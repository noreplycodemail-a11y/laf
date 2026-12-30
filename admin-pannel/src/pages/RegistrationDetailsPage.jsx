import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  ClipboardCheck,
  Wallet,
  FileText,
  ExternalLink,
} from "lucide-react";
import { getRegistrationById } from "../api/registrationApi";

const LABELS = {
  registration: "Registration Only",
  registration_plus_stay: "Registration + Stay",
  laa_members: "LAA Members",
  non_laa_members: "Non-LAA Members",
  students: "Students",
  supporting_organisation: "Supporting Organisation",
  other_architects: "Other Architects",
  early_bird: "Early Bird",
  standard: "Standard",
  govt_sponsored_architects: "Govt. Sponsored Architects",
  architects: "Architects",
  accompanying_partner_spouse: "Accompanying Partner / Spouse",
  accompanying_child_under_10: "Accompanying Child (under 10 yrs)",
  accompanying_child_over_10: "Accompanying Child (over 10 yrs)",
  package_a: "Package A (22nd Jan 2027)",
  package_b: "Package B (23rd Jan 2027)",
  package_c: "Package C (22nd & 23rd Jan 2027)",
  package_d: "Package D (23rd & 24th Jan 2027)",
};

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-xs text-neutral-500 mb-1">{label}</p>
    <p className="text-sm font-medium text-neutral-900 break-words">
      {value || "—"}
    </p>
  </div>
);

const Badge = ({ text, cls = "bg-neutral-100 text-neutral-700 border-neutral-200" }) => (
  <span
    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${cls}`}
  >
    {text}
  </span>
);

const formatDateTime = (dt) => {
  if (!dt) return "—";
  return new Date(dt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const RegistrationDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [registration, setRegistration] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await getRegistrationById(id);
        if (!active) return;
        if (res.data.success) {
          setRegistration(res.data.data);
        } else {
          setError("Failed to fetch registration details");
        }
      } catch (err) {
        if (!active) return;
        setError(
          err.response?.data?.message || "Unable to load registration details"
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchDetails();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center text-neutral-500">
        Loading registration details...
      </div>
    );
  }

  if (error || !registration) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-50 cursor-pointer"
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
          {error || "Registration not found"}
        </div>
      </div>
    );
  }

  const s1 = registration.step1 || {};
  const s2 = registration.step2 || {};
  const isFree = s1.price == null || s1.price === 0;

  const coaUrl = s1.coa_certificate?.url || s1.coa_certificate?.public_url;
  const studentIdUrl = s1.student_id?.url || s1.student_id?.public_url;
  const receiptUrl = s2.payment_receipt?.url || s2.payment_receipt?.public_url;

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-50 cursor-pointer"
          >
            <ArrowLeft size={16} />
            Back
          </button>
          <div>
            <h1 className="text-xl font-bold text-neutral-900">
              {s1.title} {s1.full_name}
            </h1>
            <p className="text-xs text-neutral-500">
              Registered on {formatDateTime(registration.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            text={LABELS[s1.membership_type] || s1.membership_type || "—"}
            cls="bg-red-50 text-red-700 border-red-200"
          />
          {s1.non_laa_sub_type && (
            <Badge
              text={LABELS[s1.non_laa_sub_type] || s1.non_laa_sub_type}
              cls="bg-cyan-50 text-cyan-700 border-cyan-200"
            />
          )}
          <Badge
            text={LABELS[s1.pricing_type] || s1.pricing_type || "—"}
            cls="bg-teal-50 text-teal-700 border-teal-200"
          />
          <Badge
            text={
              isFree ? "Free" : `₹ ${(s1.price ?? 0).toLocaleString("en-IN")}`
            }
            cls={
              isFree
                ? "bg-blue-50 text-blue-700 border-blue-200"
                : "bg-emerald-50 text-emerald-700 border-emerald-200"
            }
          />
        </div>
      </div>

      {/* Main Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Personal & Contact */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-neutral-100">
              <User size={18} className="text-red-600" />
              <h2 className="text-base font-bold text-neutral-900">
                Applicant Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <DetailItem
                label="Full Name"
                value={`${s1.title || ""} ${s1.full_name || ""}`.trim()}
              />
              <DetailItem label="Email Address" value={s1.email} />
              <DetailItem label="Phone Number" value={s1.phone} />
              <DetailItem label="COA Number" value={s1.coa_number} />
              <div className="sm:col-span-2">
                <DetailItem
                  label={
                    s1.membership_type === "students"
                      ? "College Name & Address"
                      : "Firm Name & Office Address"
                  }
                  value={s1.firm_name_and_address}
                />
              </div>
            </div>
          </div>

          {/* Registration & Membership */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-neutral-100">
              <ClipboardCheck size={18} className="text-red-600" />
              <h2 className="text-base font-bold text-neutral-900">
                Registration & Membership Details
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <DetailItem
                label="Registration Type"
                value={LABELS[s1.registration_type] || s1.registration_type}
              />
              <DetailItem
                label="Membership Type"
                value={LABELS[s1.membership_type] || s1.membership_type}
              />

              {s1.membership_type === "non_laa_members" && (
                <>
                  <DetailItem
                    label="Non-LAA Sub-Category"
                    value={LABELS[s1.non_laa_sub_type] || s1.non_laa_sub_type}
                  />
                  {s1.non_laa_sub_type === "supporting_organisation" && (
                    <>
                      <DetailItem
                        label="Name of Supporting Organization"
                        value={s1.supporting_organisation_name}
                      />
                      <DetailItem
                        label="Name of President/General Secretary"
                        value={s1.supporting_organisation_president_name}
                      />
                      <DetailItem
                        label="Organisation Contact Number"
                        value={s1.supporting_organisation_contact_number}
                      />
                    </>
                  )}
                </>
              )}

              {s1.membership_type === "laa_members" && (
                <>
                  <DetailItem
                    label="Proposer LAA Member Name"
                    value={s1.proposer_laa_name}
                  />
                  <DetailItem
                    label="LAA Membership No"
                    value={s1.laa_membership_no}
                  />
                </>
              )}

              {s1.membership_type === "students" && (
                <>
                  <DetailItem
                    label="Faculty Reference Name (Must Be an LAA Member)"
                    value={s1.faculty_name}
                  />
                  <DetailItem label="Faculty Number" value={s1.faculty_number} />
                </>
              )}

              {s1.registration_type === "registration_plus_stay" && (
                <>
                  <DetailItem
                    label="Stay Categories"
                    value={
                      (Array.isArray(s1.stay_category)
                        ? s1.stay_category
                        : s1.stay_category
                          ? [s1.stay_category]
                          : []
                      )
                        .map((category) => LABELS[category] || category)
                        .join(", ")
                    }
                  />
                  <DetailItem
                    label="Selected Package"
                    value={LABELS[s1.package] || s1.package}
                  />
                </>
              )}

              <DetailItem
                label="Pricing Tier"
                value={LABELS[s1.pricing_type] || s1.pricing_type}
              />
              <DetailItem
                label="Total Amount"
                value={
                  isFree
                    ? "Free"
                    : `₹ ${(s1.price ?? 0).toLocaleString("en-IN")}`
                }
              />
              <DetailItem
                label="Declaration"
                value={s1.declaration ? "Accepted" : "Not Accepted"}
              />
            </div>

            {coaUrl && (
              <div className="mt-5 pt-4 border-t border-neutral-100">
                <p className="text-xs text-neutral-500 mb-2">COA Certificate</p>
                <a
                  href={coaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold transition"
                >
                  <FileText size={15} />
                  {s1.coa_certificate?.name || "View COA Certificate"}
                  <ExternalLink size={13} />
                </a>
              </div>
            )}

          </div>
        </div>

        {/* Right Column: Read-Only Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-100">
              <Wallet size={18} className="text-red-600" />
              <h2 className="text-base font-bold text-neutral-900">
                Payment Summary
              </h2>
            </div>

            <div className="space-y-4">
              <DetailItem
                label="Amount"
                value={
                  isFree
                    ? "Free"
                    : `₹ ${(s1.price ?? 0).toLocaleString("en-IN")}`
                }
              />

              {!isFree && (
                <>
                  <DetailItem
                    label="Transaction / Payment ID"
                    value={s2.txn_id}
                  />
                  <DetailItem
                    label="Payment Date"
                    value={formatDateTime(
                      s2.payment_date || registration.payment_status_actionAt
                    )}
                  />
                  {s2.utr_number && (
                    <DetailItem
                      label="UTR / Cheque Number"
                      value={s2.utr_number}
                    />
                  )}
                  {s2.bank_name && (
                    <DetailItem label="Bank Name" value={s2.bank_name} />
                  )}
                </>
              )}
            </div>

            {receiptUrl && (
              <div className="pt-4 border-t border-neutral-100">
                <p className="text-xs text-neutral-500 mb-2">Payment Receipt</p>
                <a
                  href={receiptUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold transition"
                >
                  <FileText size={15} />
                  {s2.payment_receipt?.name || "View Payment Receipt"}
                  <ExternalLink size={13} />
                </a>
              </div>
            )}
          </div>

          {studentIdUrl && (
            <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-neutral-100">
                <div className="flex items-center gap-2.5">
                  <FileText size={18} className="text-red-600" />
                  <h2 className="text-base font-bold text-neutral-900">
                    Student ID
                  </h2>
                </div>
                <a
                  href={studentIdUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                >
                  Open Full
                  <ExternalLink size={12} />
                </a>
              </div>

              {s1.student_id?.type === "application/pdf" ||
                studentIdUrl.toLowerCase().endsWith(".pdf") ? (
                <a
                  href={studentIdUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-6 rounded-xl bg-neutral-50 border border-dashed border-neutral-300 hover:bg-neutral-100 text-neutral-800 text-xs font-semibold transition"
                >
                  <FileText size={18} className="text-red-600" />
                  {s1.student_id?.name || "View Student ID (PDF)"}
                  <ExternalLink size={13} />
                </a>
              ) : (
                <a
                  href={studentIdUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50"
                >
                  <img
                    src={studentIdUrl}
                    alt={s1.student_id?.name || "Student ID"}
                    className="w-full h-auto max-h-72 object-contain"
                  />
                </a>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default RegistrationDetailsPage;
