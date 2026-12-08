import React from "react";
import { Download, CheckCircle2, Calendar } from "lucide-react";

const RegistrationDetails = () => {
  const isEarlyBird = new Date() <= new Date("2026-12-20T23:59:59");

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
        <div className="bg-gradient-to-r from-[#a92200] to-[#8a1c00] p-6 text-white">
          <h2 className="text-2xl font-bold mb-1">Registration</h2>
          <p className="text-sm text-white/80 mb-3">
            Lucknow Architecture Festival 2026
          </p>
          <div className="flex flex-col gap-1.5 text-xs">
            {/* Early Bird Row */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded font-bold bg-green-500">
                EARLY BIRD
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={12} /> Till 20 Dec 2026
              </span>
              {isEarlyBird && (
                <span className="px-1.5 py-0.5 rounded bg-white text-green-700 font-bold text-[10px]">
                  ACTIVE
                </span>
              )}
            </div>
            {/* Standard Row */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded font-bold bg-gray-600">
                STANDARD
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={12} /> From 21 Dec 2026
              </span>
              {!isEarlyBird && (
                <span className="px-1.5 py-0.5 rounded bg-white text-gray-700 font-bold text-[10px]">
                  ACTIVE
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Download Brochure */}
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <a
            href="img/ArchitectBrochure with Details_LAF2.0.pdf"
            download="ArchitectBrochure with Details_LAF2.0.pdf"
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold text-sm transition-colors"
          >
            <Download size={16} />
            Download Event Brochure
          </a>
        </div>

        {/* Registration Only Table */}
        <div className="p-4">
          <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-2">
            Registration Fee
          </h3>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left px-3 py-2 font-bold text-gray-700">Category</th>
                  <th className="text-center px-3 py-2 font-bold text-gray-700">Early Bird</th>
                  <th className="text-center px-3 py-2 font-bold text-gray-700">Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-3 py-2">LAA Members</td>
                  <td className="px-3 py-2 text-center font-semibold text-green-600">Free</td>
                  <td className="px-3 py-2 text-center">₹500</td>
                </tr>
                <tr>
                  <td className="px-3 py-2">Supporting Organisation</td>
                  <td className="px-3 py-2 text-center">₹2,000</td>
                  <td className="px-3 py-2 text-center">₹3,000</td>
                </tr>
                <tr>
                  <td className="px-3 py-2">Other Architects</td>
                  <td className="px-3 py-2 text-center">₹3,000</td>
                  <td className="px-3 py-2 text-center">₹4,000</td>
                </tr>
                <tr>
                  <td className="px-3 py-2">Students</td>
                  <td className="px-3 py-2 text-center font-semibold text-green-600">Free</td>
                  <td className="px-3 py-2 text-center">₹200</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Registration + Stay Table */}
        <div className="p-4 pt-0">
          <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-2">
            Registration + Stay
          </h3>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-xs">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left px-2 py-2 font-bold text-gray-700">Package</th>
                  <th className="text-left px-2 py-2 font-bold text-gray-700">Category</th>
                  <th className="text-center px-2 py-2 font-bold text-gray-700">Early</th>
                  <th className="text-center px-2 py-2 font-bold text-gray-700">Std.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { pkg: "Package A (20 Jan)", rowSpan: 4 },
                  { pkg: "Package B (21 Jan)", rowSpan: 4 },
                  { pkg: "Package C (20–23 Jan)", rowSpan: 4 },
                ].map(({ pkg, rowSpan }, pkgIdx) => (
                  <React.Fragment key={pkgIdx}>
                    <tr>
                      <td rowSpan={rowSpan} className="px-2 py-2 font-semibold bg-gray-50 align-top">
                        {pkg}
                      </td>
                      <td className="px-2 py-2">Architects</td>
                      <td className="px-2 py-2 text-center">₹{pkgIdx === 2 ? "5,000" : "3,000"}</td>
                      <td className="px-2 py-2 text-center">₹{pkgIdx === 2 ? "6,000" : "4,000"}</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2">Engineer / Other Industry</td>
                      <td className="px-2 py-2 text-center">₹{pkgIdx === 2 ? "17,500" : "10,000"}</td>
                      <td className="px-2 py-2 text-center">₹{pkgIdx === 2 ? "20,000" : "12,000"}</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2">Accompanying Partner/Spouse</td>
                      <td className="px-2 py-2 text-center">₹{pkgIdx === 2 ? "5,500" : "3,500"}</td>
                      <td className="px-2 py-2 text-center">₹{pkgIdx === 2 ? "6,500" : "4,500"}</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2">Accompanying Child (&lt;12 yrs)</td>
                      <td className="px-2 py-2 text-center">₹{pkgIdx === 2 ? "2,500" : "1,500"}</td>
                      <td className="px-2 py-2 text-center">₹{pkgIdx === 2 ? "2,500" : "1,500"}</td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inclusions */}
        <div className="p-4 pt-0">
          <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-2">
            Inclusions
          </h3>
          <ul className="space-y-1.5 text-sm text-gray-600">
            {[
              "Entry to festival arena on all 3 days",
              "Hotel stay on double-sharing basis (Centrum / Fairfield / Hilton)",
              "Breakfast at hotel & Lunch/Tea on all 3 days at venue",
              "Passes for Grand Gala (Not for Students)",
              "Early check-in subject to availability",
              "Hotel accommodation on first-come, first-serve basis",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RegistrationDetails;