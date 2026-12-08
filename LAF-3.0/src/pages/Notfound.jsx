import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-neutral-50 px-5 py-20 overflow-hidden">

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(#e5e5e5 1px, transparent 1px),
            linear-gradient(90deg, #e5e5e5 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-2xl">

        <p className="text-red-600 text-xs md:text-sm uppercase tracking-[4px] font-semibold mb-5">
          Lucknow Architecture Festival
        </p>

        <h1 className="text-[100px] md:text-[180px] leading-none font-bold text-red-600">
          404
        </h1>

        <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 mt-4">
          Page Not Found
        </h2>

        <p className="text-neutral-500 text-sm md:text-base leading-relaxed mt-5">
          The page you are looking for is currently unavailable.
          <br />
          Please check back later.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-7 py-3.5 mt-8 rounded-md font-medium transition-all duration-300"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

      </div>
    </section>
  );
};

export default NotFound;