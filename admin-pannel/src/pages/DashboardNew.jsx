import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserPlus,
  GraduationCap,
  CheckCircle2,
  Clock,
  XCircle,
  CreditCard,
  RefreshCw,
  Eye,
  ClipboardList,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";

const LABELS = {
  laa_members: "LAA Members",
  non_laa_members: "Non-LAA Members",
  students: "Students",
  supporting_organisation: "Supporting Organisation",
  other_architects: "Other Architects",
  registration: "Registration Only",
  registration_plus_stay: "Registration + Stay",
};

const PILLAR_COLORS = ["#dc2626", "#2563eb", "#16a34a"];

const getPaymentStatus = (reg) => {
  if (!reg) return "pending";
  if (reg.step1?.price == null || reg.step1?.price === 0) return "free";
  if (reg.payment_status) return "verified";
  if (reg.payment_rejection_reason) return "rejected";
  return "pending";
};

const getApplicationStatus = (reg) => {
  if (!reg) return "pending";
  if (reg.application_status) return "approved";
  if (reg.rejection_reason) return "rejected";
  return "pending";
};

const DashboardNew = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/registration-dashboard");
        if (!active) return;
        if (res.data?.success) {
          setData(res.data.data);
        } else {
          setError("Failed to load dashboard data");
        }
      } catch (err) {
        if (!active) return;
        setError(
          err.response?.data?.message || "Unable to load registration dashboard"
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchDashboard();
    return () => {
      active = false;
    };
  }, [refreshKey]);

  if (loading && !data) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center text-neutral-500">
        Loading registration dashboard...
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
        {error}
      </div>
    );
  }

  const regStats = data?.registrations || {};
  const regPayStats = data?.registrationPaymentStatus || {};
  const appStats = data?.applicationStatus || {};
  const payStats = data?.payments || {};
  const chartData = data?.chartBreakdown || [];
  const recentRegistrations = data?.recentRegistrations || [];
  const recentPayments = data?.recentPayments || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">
            Registration Dashboard
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Overview of registrations, verifications, and payments
          </p>
        </div>

        <button
          onClick={() => setRefreshKey((k) => k + 1)}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 hover:bg-neutral-50 rounded-xl text-sm font-medium text-neutral-700 transition cursor-pointer disabled:opacity-50 self-start sm:self-auto"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Top 4 Registration Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-neutral-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Total Registrations
            </p>
            <ClipboardList size={18} className="text-red-600" />
          </div>
          <p className="text-3xl font-bold text-neutral-900 mt-2">
            {regStats.total ?? 0}
          </p>
          <p className="text-xs text-neutral-500 mt-2">
            Paid: <span className="font-semibold text-neutral-800">{regStats.paid ?? 0}</span>
            {" • "}
            Free: <span className="font-semibold text-neutral-800">{regStats.free ?? 0}</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              LAA Members
            </p>
            <Users size={18} className="text-red-600" />
          </div>
          <p className="text-3xl font-bold text-neutral-900 mt-2">
            {regStats.laaMembers ?? 0}
          </p>
          <p className="text-xs text-neutral-500 mt-2">
            Lucknow Architects Association
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Non-LAA Members
            </p>
            <UserPlus size={18} className="text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-neutral-900 mt-2">
            {regStats.nonLaaMembers ?? 0}
          </p>
          <p className="text-xs text-neutral-500 mt-2">
            Supporting Org:{" "}
            <span className="font-semibold text-neutral-800">
              {regStats.supportingOrganisation ?? 0}
            </span>
            {" • "}
            Other:{" "}
            <span className="font-semibold text-neutral-800">
              {regStats.otherArchitects ?? 0}
            </span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Students
            </p>
            <GraduationCap size={18} className="text-emerald-600" />
          </div>
          <p className="text-3xl font-bold text-neutral-900 mt-2">
            {regStats.students ?? 0}
          </p>
          <p className="text-xs text-neutral-500 mt-2">
            Student registrations
          </p>
        </div>
      </div>

      {/* Verification & Payment Collection Summary (3 Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Registration Payment Verification */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-5 shadow-sm space-y-3">
          <h2 className="text-sm font-bold text-neutral-900">
            Registration Payment Status
          </h2>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
              <CheckCircle2 size={16} className="text-emerald-600 mx-auto" />
              <p className="text-lg font-bold text-emerald-700 mt-1">
                {regPayStats.verified ?? 0}
              </p>
              <p className="text-[11px] font-medium text-emerald-700">Verified</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
              <Clock size={16} className="text-amber-600 mx-auto" />
              <p className="text-lg font-bold text-amber-700 mt-1">
                {regPayStats.pending ?? 0}
              </p>
              <p className="text-[11px] font-medium text-amber-700">Pending</p>
            </div>
            <div className="p-3 rounded-xl bg-red-50 border border-red-100">
              <XCircle size={16} className="text-red-600 mx-auto" />
              <p className="text-lg font-bold text-red-700 mt-1">
                {regPayStats.rejected ?? 0}
              </p>
              <p className="text-[11px] font-medium text-red-700">Rejected</p>
            </div>
          </div>
        </div>

        {/* Application Status */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-5 shadow-sm space-y-3">
          <h2 className="text-sm font-bold text-neutral-900">
            Application Status
          </h2>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
              <CheckCircle2 size={16} className="text-emerald-600 mx-auto" />
              <p className="text-lg font-bold text-emerald-700 mt-1">
                {appStats.approved ?? 0}
              </p>
              <p className="text-[11px] font-medium text-emerald-700">Approved</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
              <Clock size={16} className="text-amber-600 mx-auto" />
              <p className="text-lg font-bold text-amber-700 mt-1">
                {appStats.pending ?? 0}
              </p>
              <p className="text-[11px] font-medium text-amber-700">Pending</p>
            </div>
            <div className="p-3 rounded-xl bg-red-50 border border-red-100">
              <XCircle size={16} className="text-red-600 mx-auto" />
              <p className="text-lg font-bold text-red-700 mt-1">
                {appStats.rejected ?? 0}
              </p>
              <p className="text-[11px] font-medium text-red-700">Rejected</p>
            </div>
          </div>
        </div>

        {/* Payments Collection Summary */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-neutral-900">
              Payments Collection
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-neutral-800">
              <CreditCard size={14} className="text-red-600" />
              {payStats.total ?? 0} (₹ {(payStats.totalAmount ?? 0).toLocaleString("en-IN")})
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
              <p className="text-lg font-bold text-emerald-700">
                {payStats.approved ?? 0}
              </p>
              <p className="text-[11px] font-medium text-emerald-700">Approved</p>
              <p className="text-[10px] text-emerald-600 mt-0.5">
                ₹ {(payStats.approvedAmount ?? 0).toLocaleString("en-IN")}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
              <p className="text-lg font-bold text-amber-700">
                {payStats.pending ?? 0}
              </p>
              <p className="text-[11px] font-medium text-amber-700">Pending</p>
              <p className="text-[10px] text-amber-600 mt-0.5">
                ₹ {(payStats.pendingAmount ?? 0).toLocaleString("en-IN")}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-red-50 border border-red-100">
              <p className="text-lg font-bold text-red-700">
                {payStats.rejected ?? 0}
              </p>
              <p className="text-[11px] font-medium text-red-700">Rejected</p>
              <p className="text-[10px] text-red-600 mt-0.5">
                ₹ {(payStats.rejectedAmount ?? 0).toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Registration Breakdown Chart (3 Pillars) */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm">
        <h2 className="text-base font-bold text-neutral-900 mb-4">
          Registration Breakdown
        </h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#525252" }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#525252" }} />
              <Tooltip />
              <Bar dataKey="count" name="Registrations" radius={[8, 8, 0, 0]} barSize={56}>
                {chartData.map((_, idx) => (
                  <Cell
                    key={idx}
                    fill={PILLAR_COLORS[idx % PILLAR_COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Registrations & Recent Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Registrations */}
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
            <h2 className="text-base font-bold text-neutral-900">
              Recent Registrations
            </h2>
            <span className="text-xs text-neutral-500">Latest 5</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] font-semibold uppercase text-neutral-500">
                  <th className="py-3 px-4">Applicant</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {recentRegistrations.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-neutral-500">
                      No recent registrations.
                    </td>
                  </tr>
                ) : (
                  recentRegistrations.map((item) => {
                    const s1 = item.step1 || {};
                    return (
                      <tr key={item._id} className="hover:bg-neutral-50/70">
                        <td className="py-3 px-4">
                          <p className="font-semibold text-neutral-900">
                            {s1.title} {s1.full_name}
                          </p>
                          <p className="text-xs text-neutral-500">{s1.phone}</p>
                        </td>
                        <td className="py-3 px-4 text-xs text-neutral-700">
                          {LABELS[s1.membership_type] || s1.membership_type}
                        </td>
                        <td className="py-3 px-4 space-y-1">
                          <div>
                            <StatusBadge status={getPaymentStatus(item)} />
                          </div>
                          <div>
                            <StatusBadge status={getApplicationStatus(item)} />
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => navigate(`/registrations/${item._id}`)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-xs font-semibold cursor-pointer"
                          >
                            <Eye size={13} />
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Payments */}
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
            <h2 className="text-base font-bold text-neutral-900">
              Recent Payments
            </h2>
            <span className="text-xs text-neutral-500">Latest 5</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] font-semibold uppercase text-neutral-500">
                  <th className="py-3 px-4">Applicant</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {recentPayments.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-neutral-500">
                      No recent payments.
                    </td>
                  </tr>
                ) : (
                  recentPayments.map((p) => {
                    const reg = p.registrationId || {};
                    const s1 = reg.step1 || {};
                    return (
                      <tr key={p._id} className="hover:bg-neutral-50/70">
                        <td className="py-3 px-4">
                          <p className="font-semibold text-neutral-900">
                            {s1.title} {s1.full_name}
                          </p>
                          <p className="text-xs text-neutral-500">{s1.phone}</p>
                        </td>
                        <td className="py-3 px-4 font-semibold text-neutral-900">
                          ₹ {(p.amount ?? 0).toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-4">
                          <StatusBadge status={getPaymentStatus(reg)} />
                        </td>
                        <td className="py-3 px-4 text-xs text-neutral-500 whitespace-nowrap">
                          {p.createdAt
                            ? new Date(p.createdAt).toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })
                            : "—"}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardNew;
