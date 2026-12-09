import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  ClipboardCheck,
  Wallet,
  FileText,
  ExternalLink,
  CheckCircle2,
  XCircle,
  AlertCircle,
  X,
} from "lucide-react";
import Swal from "sweetalert2";
import {
  getRegistrationById,
  verifyRegistrationPayment,
  rejectRegistrationPayment,
  approveRegistrationApplication,
  rejectRegistrationApplication,
} from "../api/registrationApi";
import StatusBadge from "../components/StatusBadge";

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
  package_a: "Package A (20th Jan)",
  package_b: "Package B (21st Jan)",
  package_c: "Package C (20th–23rd Jan)",
};

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-xs text-neutral-500 mb-1">{label}</p>
    <p className="text-sm font-medium text-neutral-900 break-words">
      {value || "—"}
    </p>
  </div>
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
  const [updating, setUpdating] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  const fetchDetails = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getRegistrationById(id);
      if (res.data.success) {
        setRegistration(res.data.data);
      } else {
        setError("Failed to fetch registration details");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load registration details"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const handleOpenPaymentModal = () => {
    setPaymentModalOpen(true);
  };

  const handleConfirmVerifyPayment = async () => {
    try {
      setUpdating(true);
      const res = await verifyRegistrationPayment(id);
      if (res.data.success) {
        setRegistration(res.data.data);
        setPaymentModalOpen(false);
        Swal.fire({
          icon: "success",
          title: "Payment Verified",
          text: res.data.message || "Payment verified successfully",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Action Failed",
        text: err.response?.data?.message || "Failed to verify payment",
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleConfirmRejectPayment = async () => {
    const { isConfirmed, value: rejectionReason } = await Swal.fire({
      title: "Reject Payment?",
      input: "textarea",
      inputLabel: "Rejection Reason (Optional)",
      inputPlaceholder: "Enter reason for rejecting payment...",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#737373",
      confirmButtonText: "Yes, Reject Payment",
    });

    if (!isConfirmed) return;

    try {
      setUpdating(true);
      const res = await rejectRegistrationPayment(id, {
        rejection_reason: (rejectionReason || "").trim(),
      });
      if (res.data.success) {
        setRegistration(res.data.data);
        setPaymentModalOpen(false);
        Swal.fire({
          icon: "success",
          title: "Payment Rejected",
          text: res.data.message || "Payment rejected",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Action Failed",
        text: err.response?.data?.message || "Failed to reject payment",
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleRejectPayment = async () => {
    const { isConfirmed, value: rejectionReason } = await Swal.fire({
      title: "Reject Payment?",
      input: "textarea",
      inputLabel: "Rejection Reason (Optional)",
      inputPlaceholder: "Enter reason for rejecting payment...",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#737373",
      confirmButtonText: "Yes, Reject Payment",
    });

    if (!isConfirmed) return;

    try {
      setUpdating(true);
      const res = await rejectRegistrationPayment(id, {
        rejection_reason: (rejectionReason || "").trim(),
      });
      if (res.data.success) {
        setRegistration(res.data.data);
        Swal.fire({
          icon: "success",
          title: "Payment Rejected",
          text: res.data.message || "Payment rejected",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Action Failed",
        text: err.response?.data?.message || "Failed to reject payment",
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleApproveApplication = async () => {
    const isFreeReg =
      registration?.step1?.price == null || registration?.step1?.price === 0;
    if (!isFreeReg && !registration?.payment_status) return;

    const confirm = await Swal.fire({
      title: "Approve Application?",
      text: "Are you sure you want to approve this registration application?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#737373",
      confirmButtonText: "Yes, Approve Application",
    });

    if (!confirm.isConfirmed) return;

    try {
      setUpdating(true);
      const res = await approveRegistrationApplication(id);
      if (res.data.success) {
        setRegistration(res.data.data);
        Swal.fire({
          icon: "success",
          title: "Application Approved",
          text: res.data.message || "Application approved successfully",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Action Failed",
        text: err.response?.data?.message || "Failed to approve application",
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleRejectApplication = async () => {
    const { isConfirmed, value: rejectionReason } = await Swal.fire({
      title: "Reject Application?",
      input: "textarea",
      inputLabel: "Rejection Reason (Optional)",
      inputPlaceholder: "Enter reason for rejecting application...",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#737373",
      confirmButtonText: "Yes, Reject Application",
    });

    if (!isConfirmed) return;

    try {
      setUpdating(true);
      const res = await rejectRegistrationApplication(id, {
        rejection_reason: (rejectionReason || "").trim(),
      });
      if (res.data.success) {
        setRegistration(res.data.data);
        Swal.fire({
          icon: "success",
          title: "Application Rejected",
          text: res.data.message || "Application rejected",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Action Failed",
        text: err.response?.data?.message || "Failed to reject application",
      });
    } finally {
      setUpdating(false);
    }
  };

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

  const paymentStatusLabel = isFree
    ? "free"
    : registration.payment_status
    ? "verified"
    : registration.payment_rejection_reason ||
      registration.payment_status_actionAt
    ? "rejected"
    : "pending";

  const applicationStatusLabel = registration.application_status
    ? "approved"
    : registration.rejection_reason
    ? "rejected"
    : "pending";

  const coaUrl = s1.coa_certificate?.url || s1.coa_certificate?.public_url;
  const receiptUrl = s2.payment_receipt?.url || s2.payment_receipt?.public_url;
  const isReceiptImage =
    s2.payment_receipt?.type?.startsWith("image/") ||
    /\.(jpe?g|png|gif|webp)$/i.test(s2.payment_receipt?.name || "");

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

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs text-neutral-500">
            <span>Payment:</span>
            <StatusBadge status={paymentStatusLabel} />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-neutral-500">
            <span>Application:</span>
            <StatusBadge status={applicationStatusLabel} />
          </div>
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns */}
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
                  label="Firm Name & Office Address"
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
                <DetailItem
                  label="Non-LAA Sub-Category"
                  value={LABELS[s1.non_laa_sub_type] || s1.non_laa_sub_type}
                />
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

              {s1.registration_type === "registration_plus_stay" && (
                <>
                  <DetailItem
                    label="Stay Category"
                    value={LABELS[s1.stay_category] || s1.stay_category}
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
                  s1.price === 0
                    ? "FREE"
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

          {/* Payment Details */}
          {!isFree && (
            <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-neutral-100">
                <Wallet size={18} className="text-red-600" />
                <h2 className="text-base font-bold text-neutral-900">
                  Payment Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <DetailItem label="UTR / Cheque Number" value={s2.utr_number} />
                <DetailItem label="Transaction ID" value={s2.txn_id} />
                <DetailItem label="Bank Name" value={s2.bank_name} />
                <DetailItem
                  label="Payment Date"
                  value={
                    s2.payment_date
                      ? new Date(s2.payment_date).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"
                  }
                />
              </div>

              {receiptUrl && (
                <div className="mt-5 pt-4 border-t border-neutral-100">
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
          )}
        </div>

        {/* Right Column: Verification Actions */}
        <div className="space-y-6">
          {/* Payment Verification Card */}
          {!isFree && (
            <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-neutral-900">
                  Payment Verification
                </h2>
                <StatusBadge status={paymentStatusLabel} />
              </div>

              {registration.payment_status_actionAt && (
                <p className="text-xs text-neutral-500">
                  Last updated: {formatDateTime(registration.payment_status_actionAt)}
                </p>
              )}

              {registration.payment_rejection_reason && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700">
                  <span className="font-semibold">Rejection Reason: </span>
                  {registration.payment_rejection_reason}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  disabled={updating || registration.payment_status}
                  onClick={handleOpenPaymentModal}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  Verify Payment
                </button>

                <button
                  type="button"
                  disabled={updating}
                  onClick={handleRejectPayment}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <XCircle size={15} />
                  Reject Payment
                </button>
              </div>
            </div>
          )}

          {/* Application Verification Card */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-neutral-900">
                Application Verification
              </h2>
              <StatusBadge status={applicationStatusLabel} />
            </div>

            {registration.application_status_actionAt && (
              <p className="text-xs text-neutral-500">
                Last updated:{" "}
                {formatDateTime(registration.application_status_actionAt)}
              </p>
            )}

            {registration.rejection_reason && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700">
                <span className="font-semibold">Rejection Reason: </span>
                {registration.rejection_reason}
              </div>
            )}

            {!isFree && !registration.payment_status && (
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                <span>
                  Payment must be verified before approving the application.
                </span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                disabled={
                  updating ||
                  (!isFree && !registration.payment_status) ||
                  registration.application_status
                }
                onClick={handleApproveApplication}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <CheckCircle2 size={15} />
                Approve
              </button>

              <button
                type="button"
                disabled={updating}
                onClick={handleRejectApplication}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <XCircle size={15} />
                Reject
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ============ PAYMENT VERIFICATION MODAL ============ */}
      {paymentModalOpen && (
        <div
          className="fixed inset-0 z-[999] bg-black/50 flex items-center justify-center p-4"
          onClick={() => !updating && setPaymentModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-200">
              <div>
                <h3 className="text-base font-bold text-neutral-900">
                  Verify Payment
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Review the receipt before verifying
                </p>
              </div>
              <button
                type="button"
                disabled={updating}
                onClick={() => setPaymentModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-red-500 transition disabled:opacity-40"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4 overflow-y-auto">
              {/* Amount + meta */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200">
                  <p className="text-xs text-neutral-500 mb-1">Amount</p>
                  <p className="font-bold text-neutral-900">
                    {s1.price === 0
                      ? "FREE"
                      : `₹ ${(s1.price ?? 0).toLocaleString("en-IN")}`}
                  </p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200">
                  <p className="text-xs text-neutral-500 mb-1">Applicant</p>
                  <p className="font-semibold text-neutral-900 truncate">
                    {s1.title} {s1.full_name}
                  </p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200">
                  <p className="text-xs text-neutral-500 mb-1">UTR / Txn ID</p>
                  <p className="font-semibold text-neutral-900 text-xs break-all">
                    {s2.utr_number || s2.txn_id || "—"}
                  </p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200">
                  <p className="text-xs text-neutral-500 mb-1">Bank</p>
                  <p className="font-semibold text-neutral-900 text-xs truncate">
                    {s2.bank_name || "—"}
                  </p>
                </div>
              </div>

              {/* Receipt preview */}
              <div>
                <p className="text-xs font-semibold text-neutral-700 mb-2">
                  Payment Receipt
                </p>
                {receiptUrl ? (
                  isReceiptImage ? (
                    <a
                      href={receiptUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block"
                    >
                      <img
                        src={receiptUrl}
                        alt="Payment Receipt"
                        className="w-full max-h-72 object-contain rounded-xl border border-neutral-200 bg-neutral-50"
                      />
                    </a>
                  ) : (
                    <a
                      href={receiptUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 py-6 rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 hover:bg-neutral-100 text-neutral-700 text-sm font-semibold transition"
                    >
                      <FileText size={18} />
                      Open Receipt (PDF)
                      <ExternalLink size={14} />
                    </a>
                  )
                ) : (
                  <div className="flex items-center justify-center py-6 rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 text-neutral-500 text-sm">
                    No receipt uploaded
                  </div>
                )}
              </div>
            </div>

            {/* Footer actions */}
            <div className="px-5 py-3.5 border-t border-neutral-200 grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={updating}
                onClick={handleConfirmVerifyPayment}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <CheckCircle2 size={16} />
                {updating ? "Processing..." : "Approve Payment"}
              </button>

              <button
                type="button"
                disabled={updating}
                onClick={handleConfirmRejectPayment}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <XCircle size={16} />
                Reject Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegistrationDetailsPage;