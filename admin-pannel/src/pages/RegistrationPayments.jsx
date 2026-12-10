import { useState, useEffect } from "react";
import {
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  X,
} from "lucide-react";
import { getAllRegistrationPayments } from "../api/registrationApi";
import StatusBadge from "../components/StatusBadge";

const MEMBERSHIP_META = {
  laa_members: {
    label: "LAA Member",
    cls: "bg-red-50 text-red-700 border-red-200",
  },
  non_laa_members: {
    label: "Non-LAA Member",
    cls: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  students: {
    label: "Student",
    cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
};

const SUB_TYPE_META = {
  supporting_organisation: {
    label: "Supporting Org",
    cls: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  other_architects: {
    label: "Other Architects",
    cls: "bg-orange-50 text-orange-700 border-orange-200",
  },
};

const REG_TYPE_META = {
  registration: {
    label: "Registration Only",
    cls: "bg-slate-100 text-slate-700 border-slate-200",
  },
  registration_plus_stay: {
    label: "Reg + Stay",
    cls: "bg-purple-50 text-purple-700 border-purple-200",
  },
};

const PRICING_META = {
  early_bird: {
    label: "Early Bird",
    cls: "bg-teal-50 text-teal-700 border-teal-200",
  },
  standard: {
    label: "Standard",
    cls: "bg-amber-50 text-amber-700 border-amber-200",
  },
};

const TagBadge = ({ text, cls = "bg-neutral-100 text-neutral-700 border-neutral-200" }) => (
  <span
    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${cls}`}
  >
    {text}
  </span>
);

const RegistrationPayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [membershipTypeFilter, setMembershipTypeFilter] = useState("");
  const [registrationTypeFilter, setRegistrationTypeFilter] = useState("");
  const [pricingTypeFilter, setPricingTypeFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);

  const itemsPerPage = 10;
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setCurrentPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;

    const loadPayments = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          page: currentPage,
          limit: itemsPerPage,
        };

        if (debouncedSearch) params.search = debouncedSearch;
        if (statusFilter) params.status = statusFilter;
        if (membershipTypeFilter) params.membership_type = membershipTypeFilter;
        if (registrationTypeFilter) {
          params.registration_type = registrationTypeFilter;
        }
        if (pricingTypeFilter) params.pricing_type = pricingTypeFilter;
        if (fromDate) params.from = fromDate;
        if (toDate) params.to = toDate;

        const response = await getAllRegistrationPayments(params);

        if (!active) return;

        if (response.data.success) {
          const { data, pagination } = response.data;
          setPayments(data || []);
          setTotalPages(Math.max(1, pagination?.totalPages || 1));
          setTotalRecords(pagination?.total || 0);
          setCurrentPage(pagination?.page || 1);
          setHasNext(Boolean(pagination?.hasNext));
          setHasPrev(Boolean(pagination?.hasPrev));
        } else {
          setError("Failed to fetch registration payments");
        }
      } catch (err) {
        if (!active) return;
        setError(
          err.response?.data?.message || "Unable to load registration payments"
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    loadPayments();

    return () => {
      active = false;
    };
  }, [
    currentPage,
    debouncedSearch,
    statusFilter,
    membershipTypeFilter,
    registrationTypeFilter,
    pricingTypeFilter,
    fromDate,
    toDate,
    refreshKey,
  ]);

  const hasActiveFilters =
    Boolean(search) ||
    Boolean(statusFilter) ||
    Boolean(membershipTypeFilter) ||
    Boolean(registrationTypeFilter) ||
    Boolean(pricingTypeFilter) ||
    Boolean(fromDate) ||
    Boolean(toDate);

  const handleResetFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setStatusFilter("");
    setMembershipTypeFilter("");
    setRegistrationTypeFilter("");
    setPricingTypeFilter("");
    setFromDate("");
    setToDate("");
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">
            Registration Payments
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            All Razorpay payment orders (created, paid, and failed)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-neutral-700">
            <CreditCard size={16} className="text-red-600" />
            <span>Total: {totalRecords}</span>
          </div>

          <button
            onClick={() => setRefreshKey((prev) => prev + 1)}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 hover:bg-neutral-50 rounded-xl text-sm font-medium text-neutral-700 transition cursor-pointer disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative lg:col-span-2">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, email, order ID, payment ID..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          >
            <option value="">All Status</option>
            <option value="created">Cancled</option>
            <option value="paid">Paid</option>
            <option value="failed">Failed</option>
          </select>

          <select
            value={membershipTypeFilter}
            onChange={(e) => {
              setMembershipTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          >
            <option value="">All Memberships</option>
            <option value="laa_members">LAA Members</option>
            <option value="non_laa_members">Non-LAA Members</option>
            <option value="students">Students</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <select
            value={registrationTypeFilter}
            onChange={(e) => {
              setRegistrationTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          >
            <option value="">All Reg. Types</option>
            <option value="registration">Registration Only</option>
            <option value="registration_plus_stay">Registration + Stay</option>
          </select>

          <select
            value={pricingTypeFilter}
            onChange={(e) => {
              setPricingTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          >
            <option value="">All Pricing Tiers</option>
            <option value="early_bird">Early Bird</option>
            <option value="standard">Standard</option>
          </select>

          <input
            type="date"
            value={fromDate}
            onChange={(e) => {
              setFromDate(e.target.value);
              setCurrentPage(1);
            }}
            title="From Date"
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          />

          <input
            type="date"
            value={toDate}
            onChange={(e) => {
              setToDate(e.target.value);
              setCurrentPage(1);
            }}
            title="To Date"
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          />
        </div>

        {hasActiveFilters && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
            >
              <X size={14} />
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-3.5 px-4">Applicant (Name / Phone / Email)</th>
                <th className="py-3.5 px-4">Order / Payment ID</th>
                <th className="py-3.5 px-4">Types</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-neutral-500">
                    Loading registration payments...
                  </td>
                </tr>
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-neutral-500">
                    No registration payments found.
                  </td>
                </tr>
              ) : (
                payments.map((item) => {
                  const s1 =
                    item.applicantStep1 ||
                    item.registrationId?.step1 ||
                    item.pending_registration?.step1 ||
                    {};
                  const membership = MEMBERSHIP_META[s1.membership_type];
                  const subType = SUB_TYPE_META[s1.non_laa_sub_type];
                  const regType = REG_TYPE_META[s1.registration_type];
                  const pricing = PRICING_META[s1.pricing_type];

                  return (
                    <tr
                      key={item._id}
                      className="hover:bg-neutral-50/70 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-neutral-900">
                          {s1.title} {s1.full_name || "—"}
                        </p>
                        <p className="text-xs text-neutral-500">{s1.phone}</p>
                        <p className="text-xs text-neutral-500">{s1.email}</p>
                      </td>

                      <td className="py-3.5 px-4 space-y-1">
                        {item.razorpay_order_id ? (
                          <div>
                            <span className="inline-block font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-800 border border-neutral-200">
                              {item.razorpay_order_id}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-neutral-400">—</span>
                        )}
                        {item.razorpay_payment_id && (
                          <p className="font-mono text-[11px] text-neutral-500">
                            Pay: {item.razorpay_payment_id}
                          </p>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1">
                          <TagBadge
                            text={membership?.label || s1.membership_type || "—"}
                            cls={membership?.cls}
                          />
                          {s1.non_laa_sub_type && (
                            <TagBadge
                              text={subType?.label || s1.non_laa_sub_type}
                              cls={subType?.cls}
                            />
                          )}
                          {s1.registration_type && (
                            <TagBadge
                              text={regType?.label || s1.registration_type}
                              cls={regType?.cls}
                            />
                          )}
                          {s1.pricing_type && (
                            <TagBadge
                              text={pricing?.label || s1.pricing_type}
                              cls={pricing?.cls}
                            />
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-semibold text-neutral-900 whitespace-nowrap">
                        ₹ {(item.amount ?? 0).toLocaleString("en-IN")}
                      </td>

                      <td className="py-3.5 px-4">
                        <StatusBadge status={item.status == "created" ? "Cancled" : item.status} />
                      </td>

                      <td className="py-3.5 px-4 text-xs text-neutral-500 whitespace-nowrap">
                        {item.paid_at || item.createdAt
                          ? new Date(
                              item.paid_at || item.createdAt
                            ).toLocaleString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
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

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3.5 border-t border-neutral-200 bg-neutral-50/50">
          <p className="text-xs text-neutral-500">
            Showing page{" "}
            <span className="font-semibold text-neutral-800">
              {currentPage}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-neutral-800">{totalPages}</span>{" "}
            ({totalRecords} total records)
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={!hasPrev || loading}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white border border-neutral-200 rounded-lg hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft size={14} />
              Prev
            </button>

            <button
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={!hasNext || loading}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white border border-neutral-200 rounded-lg hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPayments;
