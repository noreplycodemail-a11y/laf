import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Eye,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Users,
  X,
} from "lucide-react";
import { getAllRegistrations } from "../../api/registrationApi";

const REGISTRATION_TYPE_META = {
  registration: {
    label: "Registration Only",
    cls: "bg-slate-100 text-slate-700 border-slate-200",
  },
  registration_plus_stay: {
    label: "Registration + Stay",
    cls: "bg-purple-50 text-purple-700 border-purple-200",
  },
};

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
    label: "Supporting Organisation",
    cls: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  other_architects: {
    label: "Other Architects",
    cls: "bg-orange-50 text-orange-700 border-orange-200",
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

const PACKAGE_LABELS = {
  package_a: "Pkg A",
  package_b: "Pkg B",
  package_c: "Pkg C",
  package_d: "Pkg D",
};

const STAY_CATEGORY_LABELS = {
  govt_sponsored_architects: "Govt. Sponsored Architects",
  architects: "Architects",
  accompanying_partner_spouse: "Accompanying Partner / Spouse",
  accompanying_child_under_10: "Child (Under 10 yrs)",
  accompanying_child_over_10: "Child (Over 10 yrs)",
};

const Badge = ({ text, cls = "bg-neutral-100 text-neutral-700 border-neutral-200" }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${cls}`}
  >
    {text}
  </span>
);

const RegistrationsTable = ({
  title,
  subtitle,
  emptyMessage = "No registrations found.",
  fixedFilters = {},
  showMembershipFilter = false,
  showSubTypeFilter = false,
}) => {
  const navigate = useNavigate();

  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [membershipFilter, setMembershipFilter] = useState("");
  const [subTypeFilter, setSubTypeFilter] = useState("");
  const [registrationTypeFilter, setRegistrationTypeFilter] = useState("");
  const [stayCategoryFilter, setStayCategoryFilter] = useState("");
  const [feeTypeFilter, setFeeTypeFilter] = useState("");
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

  const fixedMembership = fixedFilters.membership_type || "";
  const fixedSubType = fixedFilters.non_laa_sub_type || "";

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
        };

        if (fixedMembership) {
          params.membership_type = fixedMembership;
        } else if (membershipFilter) {
          params.membership_type = membershipFilter;
        }

        if (fixedSubType) {
          params.non_laa_sub_type = fixedSubType;
        } else if (subTypeFilter) {
          params.non_laa_sub_type = subTypeFilter;
        }

        if (debouncedSearch) params.search = debouncedSearch;
        if (registrationTypeFilter) params.registration_type = registrationTypeFilter;
        if (stayCategoryFilter) params.stay_category = stayCategoryFilter;
        if (feeTypeFilter) params.fee_type = feeTypeFilter;
        if (pricingTypeFilter) params.pricing_type = pricingTypeFilter;
        if (fromDate) params.from = fromDate;
        if (toDate) params.to = toDate;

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
          setError("Failed to fetch registrations");
        }
      } catch (err) {
        if (!active) return;
        setError(
          err.response?.data?.message || "Unable to load registrations"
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
    fixedMembership,
    fixedSubType,
    membershipFilter,
    subTypeFilter,
    registrationTypeFilter,
    stayCategoryFilter,
    feeTypeFilter,
    pricingTypeFilter,
    fromDate,
    toDate,
    refreshKey,
  ]);

  const hasActiveFilters =
    Boolean(search) ||
    Boolean(membershipFilter) ||
    Boolean(subTypeFilter) ||
    Boolean(registrationTypeFilter) ||
    Boolean(stayCategoryFilter) ||
    Boolean(feeTypeFilter) ||
    Boolean(pricingTypeFilter) ||
    Boolean(fromDate) ||
    Boolean(toDate);

  const handleResetFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setMembershipFilter("");
    setSubTypeFilter("");
    setRegistrationTypeFilter("");
    setStayCategoryFilter("");
    setFeeTypeFilter("");
    setPricingTypeFilter("");
    setFromDate("");
    setToDate("");
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4">
      {/* Sub-header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-neutral-900">{title}</h2>
          {subtitle && (
            <p className="text-xs text-neutral-500 mt-0.5">{subtitle}</p>
          )}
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
      <div className="bg-white rounded-2xl border border-neutral-200 p-4 shadow-sm space-y-3">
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
              placeholder="Search name, email, phone, Txn ID..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            />
          </div>

          {showMembershipFilter && (
            <select
              value={membershipFilter}
              onChange={(e) => {
                setMembershipFilter(e.target.value);
                if (e.target.value !== "non_laa_members") {
                  setSubTypeFilter("");
                }
                setCurrentPage(1);
              }}
              className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            >
              <option value="">All Memberships</option>
              <option value="laa_members">LAA Members</option>
              <option value="non_laa_members">Non-LAA Members</option>
              <option value="students">Students</option>
            </select>
          )}

          {showSubTypeFilter && (
            <select
              value={subTypeFilter}
              onChange={(e) => {
                setSubTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            >
              <option value="">All Sub-Categories</option>
              <option value="supporting_organisation">Supporting Org</option>
              <option value="other_architects">Other Architects</option>
            </select>
          )}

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
            value={stayCategoryFilter}
            onChange={(e) => {
              setStayCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          >
            <option value="">All Stay Types</option>
            <option value="govt_sponsored_architects">
              Govt. Sponsored Architects
            </option>
            <option value="architects">Architects</option>
            <option value="accompanying_partner_spouse">
              Accompanying Partner / Spouse
            </option>
            <option value="accompanying_child_under_10">
              Child (Under 10 yrs)
            </option>
            <option value="accompanying_child_over_10">
              Child (Over 10 yrs)
            </option>
          </select>

          <select
            value={feeTypeFilter}
            onChange={(e) => {
              setFeeTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2.5 text-sm border border-neutral-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
          >
            <option value="">All Fee Types (Paid / Free)</option>
            <option value="paid">Paid</option>
            <option value="free">Free</option>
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
                <th className="py-3.5 px-4">Applicant</th>
                <th className="py-3.5 px-4">Category / Tags</th>
                <th className="py-3.5 px-4">Registration Type</th>
                <th className="py-3.5 px-4">Stay Type</th>
                <th className="py-3.5 px-4">Pricing Tier</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-neutral-500">
                    Loading registrations...
                  </td>
                </tr>
              ) : registrations.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-neutral-500">
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                registrations.map((item) => {
                  const s1 = item.step1 || {};
                  const stayCategories = Array.isArray(s1.stay_category)
                    ? s1.stay_category
                    : s1.stay_category
                      ? [s1.stay_category]
                      : [];
                  const regType = REGISTRATION_TYPE_META[s1.registration_type];
                  const membership = MEMBERSHIP_META[s1.membership_type];
                  const subType = SUB_TYPE_META[s1.non_laa_sub_type];
                  const pricing = PRICING_META[s1.pricing_type];
                  const isFree = s1.price == null || s1.price === 0;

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
                        <div className="flex flex-wrap gap-1.5">
                          <Badge
                            text={membership?.label || s1.membership_type || "—"}
                            cls={membership?.cls}
                          />
                          {s1.non_laa_sub_type && (
                            <Badge
                              text={subType?.label || s1.non_laa_sub_type}
                              cls={subType?.cls}
                            />
                          )}
                        </div>
                        {s1.laa_membership_no && (
                          <p className="text-[11px] text-neutral-500 mt-1">
                            LAA No: {s1.laa_membership_no}
                          </p>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex flex-col items-start gap-1">
                          <Badge
                            text={regType?.label || s1.registration_type || "—"}
                            cls={regType?.cls}
                          />
                          {s1.registration_type === "registration_plus_stay" &&
                            s1.package && (
                              <Badge
                                text={PACKAGE_LABELS[s1.package] || s1.package}
                                cls="bg-neutral-100 text-neutral-700 border-neutral-200"
                              />
                            )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        {s1.registration_type === "registration_plus_stay" &&
                        stayCategories.length ? (
                          <div className="flex flex-wrap gap-1.5">
                            {stayCategories.map((category) => (
                              <Badge
                                key={category}
                                text={
                                  STAY_CATEGORY_LABELS[category] || category
                                }
                                cls="bg-violet-50 text-violet-700 border-violet-200"
                              />
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-neutral-400">—</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <Badge
                          text={pricing?.label || s1.pricing_type || "—"}
                          cls={pricing?.cls}
                        />
                      </td>

                      <td className="py-3.5 px-4">
                        {isFree ? (
                          <Badge
                            text="Free"
                            cls="bg-blue-50 text-blue-700 border-blue-200"
                          />
                        ) : (
                          <span className="font-semibold text-neutral-900">
                            ₹ {(s1.price ?? 0).toLocaleString("en-IN")}
                          </span>
                        )}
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

export default RegistrationsTable;
