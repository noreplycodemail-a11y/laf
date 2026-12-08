import React from "react";
import RegistrationDetails from "../components/registrations/RegistrationDetails";
import RegistrationForm from "../components/registrations/RegistrationForm";

const Registration = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-[#2a2a2a] text-white rounded-xl shadow-sm mb-6 py-8 px-6 text-center">
          <h1 className="text-2xl md:text-3xl font-bold mb-1">
            Lucknow Architecture Festival Registration
          </h1>
          <a
            href="/"
            className="text-sm text-[#ff6b4a] hover:text-[#a92200] underline"
          >
            ← Back to Home
          </a>
        </div>

        {/* 50/50 split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RegistrationDetails />
          <div>
            <RegistrationForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;