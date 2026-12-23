import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X, ArrowLeft } from "lucide-react";
import { laaMembersData } from "../data/laaMembersData";

const MembersTable = ({ members }) => {
  return (
    <div className="w-full min-w-0 overflow-x-auto border border-neutral-200">

      <table className="w-full border-collapse text-left text-sm">

        <thead className="bg-[#FFF2CC] text-black">
          <tr>
            <th className="px-3 py-3 font-semibold w-[55px]">
              S.No
            </th>

            <th className="px-3 py-3 font-semibold">
              Name
            </th>

            <th className="px-3 py-3 font-semibold whitespace-nowrap">
              Membership No
            </th>
          </tr>
        </thead>

        <tbody>
          {members.map((member) => (
            <tr
              key={member.id}
              className="odd:bg-[#F0F0F0] even:bg-white border-b border-neutral-200 hover:bg-[#FFF8E7] transition-colors"
            >
              <td className="px-3 py-3 text-neutral-700">
                {member.id}
              </td>

              <td className="px-3 py-3 text-neutral-800">
                {member.name}
              </td>

              <td className="px-3 py-3 text-neutral-800 whitespace-nowrap">
                {member.membershipNo}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default function LAAMembership() {

  const [search, setSearch] = useState("");

  // Frontend searching
  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return laaMembersData.filter((member) =>
      member.name.toLowerCase().includes(query) ||
      member.membershipNo.toLowerCase().includes(query)
    );
  }, [search]);

  // Divide members into equal columns
  const getColumns = (columnCount) => {
    const chunkSize = Math.ceil(
      filteredMembers.length / columnCount
    );

    return Array.from(
      { length: columnCount },
      (_, index) =>
        filteredMembers.slice(
          index * chunkSize,
          (index + 1) * chunkSize
        )
    );
  };

  return (
    <main className="min-h-screen bg-[#F8F5EF]">

      {/* Breadcrumb */}
      <section className="border-b border-[#E7E2DA]">

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5">

          <Link
            to="/register"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D8232A] hover:text-red-800"
          >
            <ArrowLeft size={16} />
            Back to Registration
          </Link>

          <div className="flex items-center flex-wrap gap-2 text-xs text-neutral-500 mt-3">

            <Link to="/" className="hover:text-[#D8232A]">
              Home
            </Link>

            <span>/</span>

            <Link
              to="/register"
              className="hover:text-[#D8232A]"
            >
              Registration
            </Link>

            <span>/</span>

            <span className="text-[#D8232A] font-medium">
              LAA Membership
            </span>

          </div>
        </div>
      </section>

      {/* Members Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 md:py-12">

        <div className="bg-white border border-[#E7E2DA] rounded-lg shadow-sm p-3 sm:p-5 lg:p-6">

          {/* Section Heading */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">

            <h1 className="text-xl md:text-2xl font-semibold text-[#171717]">
              Registered Members
            </h1>

            <span className="text-xs sm:text-sm text-neutral-500">
              {filteredMembers.length} of {laaMembersData.length} Members
            </span>

          </div>

          {/* Search Bar */}
          <div className="relative mb-5">

            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
            />

            <input
              type="search"
              aria-label="Search registered members"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or membership no."
              className="w-full h-12 pl-11 pr-12 bg-white border border-neutral-300 rounded-md text-sm sm:text-base outline-none focus:border-[#D8232A] focus:ring-2 focus:ring-[#D8232A]/10 transition-all"
            />

            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-[#D8232A]"
              >
                <X size={18} />
              </button>
            )}

          </div>

          {/* Members Tables */}
          {filteredMembers.length > 0 ? (
            <>
              {/* Desktop - Three Columns */}
              <div className="hidden xl:grid grid-cols-3 items-start gap-5">
                {getColumns(3).map((members, index) => (
                  <MembersTable
                    key={`desktop-${index}`}
                    members={members}
                  />
                ))}
              </div>

              {/* Tablet - Two Columns */}
              <div className="hidden md:grid xl:hidden grid-cols-2 items-start gap-4">
                {getColumns(2).map((members, index) => (
                  <MembersTable
                    key={`tablet-${index}`}
                    members={members}
                  />
                ))}
              </div>

              {/* Mobile - Single Column */}
              <div className="md:hidden">
                <MembersTable members={filteredMembers} />
              </div>
            </>
          ) : (
            <div className="py-16 text-center">

              <Search
                size={36}
                className="mx-auto text-neutral-300 mb-4"
              />

              <h3 className="text-lg font-semibold text-neutral-800">
                No matching members found
              </h3>

              <p className="text-sm text-neutral-500 mt-2">
                Try searching with another name or membership number.
              </p>

              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-4 text-sm font-semibold text-[#D8232A] hover:underline"
              >
                Clear Search
              </button>

            </div>
          )}

        </div>
      </section>
    </main>
  );
}