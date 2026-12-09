
import React from "react";
import { Download, CheckCircle2 } from "lucide-react";

const RegistrationDetails = () => {
  const registrationCategories = [
    { name: "LAA Members", early: "Free", standard: "₹500" },
    {
      name: "Supporting Organisation",
      early: "₹2,000",
      standard: "₹3,000",
    },
    {
      name: "Other Architects",
      early: "₹3,000",
      standard: "₹4,000",
    },
    { name: "Students", early: "Free", standard: "₹200" },
  ];

  const packages = [
    {
      name: "Package A",
      duration: "One night stay",
      dates: "4th Nov & 5th Nov",
      rows: [
        {
          type: "Early Bird Registration",
          prices: ["₹10,000", "₹3,000", "₹3,500", "₹2,000", "₹3,000"],
        },
        {
          type: "Standard Registration",
          prices: ["₹12,000", "₹4,000", "₹4,500", "₹2,000", "₹3,000"],
        },
      ],
    },
    {
      name: "Package B",
      duration: "One night stay",
      dates: "5th Nov & 6th Nov",
      rows: [
        {
          type: "Early Bird Registration",
          prices: ["₹10,000", "₹3,000", "₹3,500", "₹2,000", "₹3,000"],
        },
        {
          type: "Standard Registration",
          prices: ["₹12,000", "₹4,000", "₹4,500", "₹2,000", "₹3,000"],
        },
      ],
    },
    {
      name: "Package C",
      duration: "Two night stay",
      dates: "4th, 5th & 6th Nov",
      rows: [
        {
          type: "Early Bird Registration",
          prices: ["₹17,500", "₹5,500", "₹6,000", "₹3,000", "₹4,500"],
        },
        {
          type: "Standard Registration",
          prices: ["₹20,000", "₹6,500", "₹7,000", "₹3,000", "₹4,500"],
        },
      ],
    },
  ];

  const packageCategories = [
    "Govt. Sponsored Architects",
    "Architects",
    "Accompanying Partner / Spouse",
    "Accompanying Child (under 10 yrs)",
    "Accompanying Child (older than 10 yrs)",
  ];

  const inclusions = [
    "Entry to festival arena on all 3 days",
    "Hotel stay on double-sharing basis (Centrum / Fairfield / Hilton)",
    "Breakfast at hotel & Lunch/Tea on all 3 days at venue",
    "Passes for Gala Dinner on 5th November",
    "Early check-in subject to availability",
    "Hotel accommodation on first-come, first-serve basis",
  ];

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#a92200] to-[#8a1c00] px-5 py-4">
          <h2 className="text-xl font-bold text-white">
            Registration and Fee
          </h2>

          <a
            href="img/ArchitectBrochure with Details_LAF2.0.pdf"
            download="ArchitectBrochure with Details_LAF2.0.pdf"
            className="flex items-center gap-2 rounded-md bg-amber-500 px-3 py-2 text-xs font-bold text-white transition hover:bg-amber-600"
          >
            <Download size={15} />
            Download Brochure
          </a>
        </div>

        <div className="space-y-7 p-4 sm:p-6">

          {/* Registration Fee */}
          <section>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-gray-800">
                Registration Fee
              </h3>
              <span className="text-xs font-medium text-gray-500">
                Early Bird & Standard Registration
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-300">
              <table className="w-full min-w-[650px] table-fixed text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="w-[22%] px-3 py-4 text-left font-semibold text-gray-700">
                      Registration
                    </th>

                    {registrationCategories.map((category) => (
                      <th
                        key={category.name}
                        className="px-3 py-4 text-center font-bold text-gray-800"
                      >
                        {category.name}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-t border-gray-200">
                    <td className="px-3 py-4 font-semibold text-[#a92200]">
                      Early Bird
                    </td>

                    {registrationCategories.map((category) => (
                      <td
                        key={category.name}
                        className="px-3 py-4 text-center font-semibold text-amber-700"
                      >
                        {category.early}
                      </td>
                    ))}
                  </tr>

                  <tr className="border-t border-gray-200">
                    <td className="px-3 py-4 font-semibold text-gray-700">
                      Standard
                    </td>

                    {registrationCategories.map((category) => (
                      <td
                        key={category.name}
                        className="px-3 py-4 text-center font-semibold text-gray-800"
                      >
                        {category.standard}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Package Registration + Stay */}
          <section>
            <div className="mb-4">
              <h3 className="text-base font-bold text-gray-800">
                Registration + Stay Packages
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Select your preferred package and registration category.
              </p>
            </div>

            <div className="space-y-4">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className="overflow-hidden rounded-2xl border border-gray-300"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[950px] table-fixed text-sm">
                      <colgroup>
                        <col className="w-[13%]" />
                        <col className="w-[16%]" />
                        <col className="w-[14.2%]" />
                        <col className="w-[10%]" />
                        <col className="w-[15%]" />
                        <col className="w-[15%]" />
                        <col className="w-[16.8%]" />
                      </colgroup>

                      <thead>
                        <tr className="bg-gray-50">
                          <th className="px-3 py-4 text-left font-bold text-gray-800">
                            Package
                          </th>

                          <th className="px-3 py-4 text-center font-bold text-gray-800">
                            Registration
                          </th>

                          {packageCategories.map((category) => (
                            <th
                              key={category}
                              className="px-2 py-4 text-center text-xs font-bold leading-relaxed text-gray-700"
                            >
                              {category}
                            </th>
                          ))}
                        </tr>
                      </thead>

                      <tbody>
                        {pkg.rows.map((row, rowIndex) => (
                          <tr
                            key={row.type}
                            className={
                              rowIndex === 0
                                ? "border-t border-gray-200"
                                : "border-t border-gray-200"
                            }
                          >
                            {rowIndex === 0 && (
                              <td
                                rowSpan={2}
                                className="border-r border-gray-200 bg-gray-50 px-3 py-4 text-center align-middle"
                              >
                                <p className="text-sm font-bold text-gray-800">
                                  {pkg.name}
                                </p>
                                <p className="mt-1 text-[11px] font-medium text-gray-500">
                                  {pkg.duration}
                                </p>
                                <p className="mt-1 text-[10px] text-gray-500">
                                  {pkg.dates}
                                </p>
                              </td>
                            )}

                            <td className="px-3 py-4 text-center">
                              <span
                                className={`text-xs font-bold leading-relaxed ${
                                  rowIndex === 0
                                    ? "text-amber-700"
                                    : "text-gray-700"
                                }`}
                              >
                                {row.type}
                              </span>
                            </td>

                            {row.prices.map((price, priceIndex) => (
                              <td
                                key={priceIndex}
                                className={`px-2 py-4 text-center font-semibold ${
                                  rowIndex === 0
                                    ? "text-amber-700"
                                    : "text-gray-800"
                                }`}
                              >
                                {price}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Inclusions */}
          <section>
            <h3 className="mb-3 text-base font-bold text-gray-800">
              Inclusions
            </h3>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <ul className="space-y-3">
                {inclusions.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-gray-600"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-amber-600"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default RegistrationDetails;
