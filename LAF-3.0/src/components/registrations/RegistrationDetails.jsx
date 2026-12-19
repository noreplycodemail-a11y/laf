
import React from "react";
import { Download } from "lucide-react";

const PriceCell = ({ amount }) => {
  if (amount === 0) return <span>Free</span>;
  const gst = Math.round(amount * 0.18);
  const total = amount + gst;
  return (
    <div className="leading-tight">
      <div>₹{total.toLocaleString("en-IN")}</div>
      <div className="mt-0.5 text-[10px] font-normal text-gray-500 whitespace-nowrap">
        ({amount.toLocaleString("en-IN")} + {gst.toLocaleString("en-IN")} GST)
      </div>
    </div>
  );
};

const RegistrationDetails = () => {
  const regCategories = [
    { name: "LAA Members", early: 0, standard: 500 },
    { name: "Supporting Organisation", early: 2000, standard: 3000 },
    { name: "Other Architects", early: 3000, standard: 4000 },
    { name: "Students", early: 0, standard: 200 },
  ];

  const packageCategories = [
    "Govt. Sponsored Architects",
    "Architects",
    "Accompanying Partner / Spouse",
    "Accompanying Child (under 10 years)",
    "Accompanying Child (older than 10 years)",
  ];

  const packages = [
    {
      name: "Package A",
      duration: "One night stay",
      dates: "22nd Jan 2027",
      early: [10000, 3000, 3500, 2000, 3000],
      standard: [12000, 4000, 4500, 2000, 3000],
    },
    {
      name: "Package B",
      duration: "One night stay",
      dates: "23rd Jan 2027",
      early: [10000, 3000, 3500, 2000, 3000],
      standard: [12000, 4000, 4500, 2000, 3000],
    },
    {
      name: "Package C",
      duration: "Two night stay",
      dates: "22nd & 23rd Jan 2027",
      early: [17500, 5500, 6000, 3000, 4500],
      standard: [20000, 6500, 7000, 3000, 4500],
    },
    {
      name: "Package D",
      duration: "Two night stay",
      dates: "23rd & 24th Jan 2027",
      early: [17500, 5500, 6000, 3000, 4500],
      standard: [20000, 6500, 7000, 3000, 4500],
    },
    {
      name: "Package E (Test)",
      duration: "One night stay",
      dates: "Testing only",
      early: [5, 5, 5, 5, 5],
      standard: [5, 5, 5, 5, 5],
    },
  ];

  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Header strip */}
        <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#a92200] to-[#8a1c00] px-4 py-2.5">
          <h2 className="text-lg font-bold text-white">
            Registration and Fee
          </h2>

          <a
            href="/laf-brochure.pdf"
            download="LAF-2.0-Architect-Brochure.pdf"
            className="flex items-center gap-1.5 rounded bg-amber-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-600 transition whitespace-nowrap"
          >
            <Download size={14} />
            Download Brochure
          </a>
        </div>

        <div className="p-3 space-y-3">
          {/* REGISTRATION ONLY */}
          <div className="rounded-lg border border-gray-300 overflow-hidden">
            <div className="overflow-x-auto w-full">
              <table className="w-full min-w-[650px] text-xs table-fixed">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="w-[20%] px-2 py-3 text-left font-bold text-gray-700 border-r border-gray-200">
                      Registration
                    </th>
                    {regCategories.map((c) => (
                      <th
                        key={c.name}
                        className="px-2 py-3 text-center font-bold text-gray-700 border-r border-gray-200 last:border-r-0 leading-tight"
                      >
                        {c.name}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="px-2 py-3 font-bold text-[#a92200] border-r border-gray-200">
                      Early Bird
                    </td>
                    {regCategories.map((c) => (
                      <td
                        key={c.name}
                        className="px-2 py-3 text-center font-bold text-amber-700 border-r border-gray-200 last:border-r-0 text-sm"
                      >
                        <PriceCell amount={c.early} />
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="px-2 py-3 font-bold text-gray-700 border-r border-gray-200">
                      Standard
                    </td>
                    {regCategories.map((c) => (
                      <td
                        key={c.name}
                        className="px-2 py-3 text-center font-bold text-gray-800 border-r border-gray-200 last:border-r-0 text-sm"
                      >
                        <PriceCell amount={c.standard} />
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* REGISTRATION + STAY */}
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className="rounded-lg border border-gray-300 overflow-hidden"
            >
              <div className="overflow-x-auto w-full">
                <table className="w-full min-w-[850px] text-xs table-fixed">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="w-[12%] px-2 py-3 text-left font-bold text-gray-700 border-r border-gray-200">
                        Package
                      </th>

                      <th className="w-[12%] px-2 py-3 text-center font-bold text-gray-700 border-r border-gray-200">
                        Registration
                      </th>

                      {packageCategories.map((c) => (
                        <th
                          key={c}
                          className="px-1.5 py-3 text-center font-bold text-gray-700 border-r border-gray-200 last:border-r-0 leading-tight align-middle"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td
                        rowSpan={2}
                        className="px-2 py-3 text-center align-middle bg-gray-50 border-r border-gray-200"
                      >
                        <p className="text-sm font-bold text-gray-800">
                          {pkg.name}
                        </p>
                        <p className="mt-0.5 text-[10px] font-medium text-gray-500">
                          {pkg.duration}
                        </p>
                        <p className="mt-0.5 text-[10px] text-gray-500">
                          {pkg.dates}
                        </p>
                      </td>

                      <td className="px-2 py-3 text-center font-bold text-[#a92200] border-r border-gray-200">
                        Early Bird
                      </td>

                      {pkg.early.map((p, i) => (
                        <td
                          key={i}
                          className="px-1.5 py-3 text-center font-bold text-amber-700 border-r border-gray-200 last:border-r-0 text-sm"
                        >
                          <PriceCell amount={p} />
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="px-2 py-3 text-center font-bold text-gray-700 border-r border-gray-200">
                        Standard
                      </td>

                      {pkg.standard.map((p, i) => (
                        <td
                          key={i}
                          className="px-1.5 py-3 text-center font-bold text-gray-800 border-r border-gray-200 last:border-r-0 text-sm"
                        >
                          <PriceCell amount={p} />
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="text-[11px] leading-relaxed text-gray-600">
            Registration + Stay prices are calculated for each selected
            outstation category. Non-LAA bookings include one additional
            registration fee per booking. GST is included in the displayed
            totals.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationDetails;
