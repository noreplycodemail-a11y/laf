import React from "react";
import { CheckCircle2 } from "lucide-react";
import RegistrationDetails from "../components/registrations/RegistrationDetails";
import RegistrationForm from "../components/registrations/RegistrationForm";

/* ==================== INLINE: Inclusions ==================== */
const Inclusions = () => {
  const inclusions = [
    "Entry to festival arena on all 3 days",
    "Hotel stay on double-sharing basis (HOTEL DAMSON PLUM, HOTEL HILTON or equivalent)",
    "Breakfast at hotel & Lunch/Tea on all 3 days at venue",
    "Passes for Gala Dinner on 23rd Jan 2027",
    "Early check-in subject to availability",
    "Hotel accommodation on first-come, first-serve basis",
  ];

  return (
    <div className="h-full">
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm h-full">
        <div className="bg-[#2a2a2a] px-4 py-2.5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Inclusions
          </h3>
        </div>
        <div className="p-4">
          <ul className="space-y-2.5">
            {inclusions.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-gray-700 leading-snug"
              >
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-600"
                />
                <span className="flex flex-wrap items-center gap-2">
                  {item}
                  {[1, 2, 3].includes(idx) && (
                    <span className="inline-flex items-center rounded-md bg-red-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-red-700">
                      EXCEPT STUDENTS
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ==================== INLINE: Bank Details ==================== */
const BankDetails = () => {
  return (
    <div className="h-auto">
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm h-auto">
        <div className="bg-[#2a2a2a] px-4 py-2.5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Bank Details
          </h3>
        </div>

        <div className="p-4 space-y-2">
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Account Name:</span>{" "}
            Lucknow Architects Association
          </p>
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Account Number:</span>{" "}
            <span className="font-mono">06871011001027</span>
          </p>
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">
              RTGS/NEFT IFSC Code:
            </span>{" "}
            <span className="font-mono">PUNB0068710</span>
          </p>
        </div>

        <div className="border-t border-gray-200 px-4 py-3">
          <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">
            For Queries, Contact
          </h4>
          <div className="space-y-1.5">
            <p className="text-sm text-gray-700">
              <a
                href="mailto:lucknowarchitecturefestival@gmail.com"
                className="font-semibold hover:underline hover:text-blue-400"
              >
                lucknowarchitecturefestival@gmail.com
              </a>
            </p>
            <p className="text-sm text-gray-700">
              <a href="tel:+918400112222" className="font-semibold hover:underline hover:text-blue-400">
                84001 12222
              </a>
              {" , "}
              <a href="tel:+919335210024" className="font-semibold hover:underline hover:text-blue-400">
                93352 10024
              </a>
              {" , "}
              <a href="tel:+919140020320" className="font-semibold hover:underline hover:text-blue-400">
                91400 20320
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==================== MAIN ==================== */

const Registration = () => {
  // const isEarlyBird = false;
  const isEarlyBird = new Date() <= new Date("2026-12-26T23:59:59.999");

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-[#2a2a2a] text-white rounded-xl shadow-sm mb-6 py-8 px-6 relative">
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Lucknow Architecture Festival Registration
            </h1>
            <p className="text-sm text-gray-300 flex items-center justify-center gap-3 flex-wrap">
              <span
                className={`inline-block px-2 py-1 rounded font-bold text-xs ${isEarlyBird
                  ? "bg-green-500 text-white"
                  : "bg-zinc-300 text-black"
                  }`}
              >
                EARLY BIRD
              </span>
              <span className="text-xs">Till 03 Jan 2027</span>

              <span
                className={`inline-block px-2 py-1 rounded font-bold text-xs ${!isEarlyBird
                  ? "bg-green-500 text-white"
                  : "bg-zinc-300 text-black"
                  }`}
              >
                STANDARD
              </span>
              <span className="text-xs">03 Jan 2027 to 10 Jan 2027</span>
            </p>
          </div>

          <a
            href="/"
            className="absolute top-4 right-4 text-sm text-[#ff6b4a] hover:text-white underline transition-colors"
          >
            ← Back to Home
          </a>
        </div>

        {/* FIRST ROW: Details + Form + Bank Details */}
<div className="grid grid-cols-1 lg:grid-cols-10 gap-6 items-start">

  {/* LEFT: Registration Details + Inclusions */}
  <div className="lg:col-span-7 flex flex-col gap-6">
    <RegistrationDetails />
    <Inclusions />
  </div>

  {/* RIGHT: Form + Bank Details */}
  <div className="lg:col-span-3 flex flex-col gap-6">
    <RegistrationForm />
    <BankDetails />
  </div>

</div>
      </div>
    </div>
  );
};

export default Registration;
