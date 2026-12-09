import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Eye,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Users,
} from "lucide-react";
import { getAllRegistrations } from "../api/registrationApi";
import StatusBadge from "../components/StatusBadge";

const REGISTRATION_TYPE_LABELS = {
  registration: "Registration Only",
  registration_plus_stay: "Registration + Stay",
};

const NON_LAA_SUB_LABELS = {
  supporting_organisation: "Supporting Organisation",
  other_architects: "Other Architects",
};

const PRICING_LABELS = {
  early_bird: "Early Bird",
  standard: "Standard",
};

const getPaymentDisplayStatus = (item) => {
  if (item.step1?.price == null || item.step1?.price === 0) return "free";
  if (item.payment_status) return "verified";
  if (item.payment_rejection_reason || item.payment_status_actionAt) {
    return "rejected";
  }
  return "pending";
};

const getApplicationDisplayStatus = (item) => {
  if (item.application_status) return "approved";
  if (item.rejection_reason) return "rejected";
  return "pending";
};

const NonLaaMembers = () => {
  const navigate = useNavigate();

  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [nonLaaSubTypeFilter, setNonLaaSubTypeFilter] = useState("");
  const [registrationTypeFilter, setRegistrationTypeFilter] = useState("");
  const [pricingTypeFilter, setPricingTypeFilter] = useState("");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState("");
  const [applicationStatusFilter, setApplicationStatusFilter] = useState("");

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

    const loadRegistrations = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          page: currentPage,
          limit: itemsPerPage,
          membership_type: "non_laa_members",
        };

        if (debouncedSearch) params.search = debouncedSearch;
        if (nonLaaSubTypeFilter) params.non_laa_sub_type = nonLaaSubTypeFilter;
        if (registrationTypeFilter) {
          params.registration_type = registrationTypeFilter;
        }
        if (pricingTypeFilter) params.pricing_type = pricingTypeFilter;
        if (paymentStatusFilter !== "") {
          params.payment_status = paymentStatusFilter;
        }
        if (applicationStatusFilter !== "") {
          params.application_status = applicationStatusFilter;
        }

        const response = await getAllRegistrations(params);

        if (!active) return;

        if (response.data.success) {
          const { data, pagination } = response.data;
          setRegistrations(data || []);
          setTotalPages(Math.max(1, pagination?.totalPages || 1));
          setTotalRecords(pagination?.total || 0);
          setCurrentPage(pagination?.page || 1);
          setHasNext(Boolean(pagination?.hasNext));
          setHasPrev(Boolean(pagination?.hasPrev));
        } else {
          setError("Failed to fetch Non-LAA members");
        }
      } catch (err) {
        if (!active) return;
        setError(
          err.response?.data?.message || "Unable to load Non-LAA members"
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    loadRegistrations();

    return () => {
      active = false;
    };
  }, [
    currentPage,
    debouncedSearch,
    nonLaaSubTypeFilter,
    registrationTypeFilter,
    pricingTypeFilter,
    paymentStatusFilter,
    applicationStatusFilter,
    refreshKey,
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">
            Non-LAA Members Registrations
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Manage Supporting Organisations and Other Architects registrations
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-neutral-700">
            <Users size={16} className="text-red-600" />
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
      <div className="bg-white rounded-2xl border border-neutral-200 p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="relative lg:col-span-2">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone, Txn ID, UTR..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            />
          </div>

          {/* Extra Filter: Supporting Organisation / Other Architects */}
          <select
            value={nonLaaSubTypeFilter}
            onChange={(e) => {
              setNonLaaSubTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          >
            <option value="">All Sub-Categories</option>
            <option value="supporting_organisation">
              Supporting Organisation
            </option>
            <option value="other_architects">Other Architects</option>
          </select>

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

          <select
            value={paymentStatusFilter}
            onChange={(e) => {
              setPaymentStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          >
            <option value="">All Payment Status</option>
            <option value="true">Payment Verified</option>
            <option value="false">Payment Pending / Rejected</option>
          </select>

          <select
            value={applicationStatusFilter}
            onChange={(e) => {
              setApplicationStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          >
            <option value="">All Application Status</option>
            <option value="true">Application Approved</option>
            <option value="false">Application Pending / Rejected</option>
          </select>
        </div>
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
                <th className="py-3.5 px-4">Applicant</th>
                <th className="py-3.5 px-4">Registration Type</th>
                <th className="py-3.5 px-4">Sub-Category</th>
                <th className="py-3.5 px-4">Pricing / Amount</th>
                <th className="py-3.5 px-4">Payment Status</th>
                <th className="py-3.5 px-4">Application Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-neutral-500">
                    Loading Non-LAA members...
                  </td>
                </tr>
              ) : registrations.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-neutral-500">
                    No Non-LAA member registrations found.
                  </td>
                </tr>
              ) : (
                registrations.map((item) => {
                  const s1 = item.step1 || {};

                  return (
                    <tr
                      key={item._id}
                      className="hover:bg-neutral-50/70 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-neutral-900">
                          {s1.title} {s1.full_name}
                        </p>
                        <p className="text-xs text-neutral-500">{s1.email}</p>
                        <p className="text-xs text-neutral-500">{s1.phone}</p>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-medium text-neutral-800">
                          {REGISTRATION_TYPE_LABELS[s1.registration_type] ||
                            s1.registration_type ||
                            "—"}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-700 text-xs font-medium">
                          {NON_LAA_SUB_LABELS[s1.non_laa_sub_type] ||
                            s1.non_laa_sub_type ||
                            "—"}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-neutral-900">
                          {s1.price === 0
                            ? "FREE"
                            : `₹ ${(s1.price ?? 0).toLocaleString("en-IN")}`}
                        </p>
                        <p className="text-xs text-neutral-500">
                          {PRICING_LABELS[s1.pricing_type] || s1.pricing_type}
                        </p>
                      </td>

                      <td className="py-3.5 px-4">
                        <StatusBadge status={getPaymentDisplayStatus(item)} />
                      </td>

                      <td className="py-3.5 px-4">
                        <StatusBadge
                          status={getApplicationDisplayStatus(item)}
                        />
                      </td>

                      <td className="py-3.5 px-4 text-xs text-neutral-500 whitespace-nowrap">
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              }
                            )
                          : "—"}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => navigate(`/registrations/${item._id}`)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-600 text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Eye size={14} />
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

export default NonLaaMembers;
