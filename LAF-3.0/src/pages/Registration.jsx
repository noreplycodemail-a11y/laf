import React from "react";
import RegistrationDetails from "../components/registrations/RegistrationDetails";
import RegistrationForm from "../components/registrations/RegistrationForm";

const Registration = () => {
  const isEarlyBird = new Date() <= new Date("2026-12-20T23:59:59");

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-[#2a2a2a] text-white rounded-xl shadow-sm mb-6 py-8 px-6 relative">
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Lucknow Architecture Festival Registration
            </h1>
            <p className="text-sm text-gray-300">
              {isEarlyBird ? (
                <>
                  <span className="inline-block px-2 py-0.5 rounded bg-green-500 text-white font-bold text-xs mr-2">
                    EARLY BIRD
                  </span>
                  Till 20 Dec 2026
                </>
              ) : (
                <>
                  <span className="inline-block px-2 py-0.5 rounded bg-gray-500 text-white font-bold text-xs mr-2">
                    STANDARD
                  </span>
                  From 21 Dec 2026
                </>
              )}
            </p>
          </div>
          {/* Back to Home — right corner */}
          <a
            href="/"
            className="absolute top-4 right-4 text-sm text-[#ff6b4a] hover:text-white underline transition-colors"
          >
            ← Back to Home
          </a>
        </div>

        {/* 70:30 split */}
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
          <div className="lg:col-span-7">
            <RegistrationDetails />
          </div>
          <div className="lg:col-span-3">
            <RegistrationForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;