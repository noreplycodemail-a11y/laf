import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight } from "lucide-react";

/**
 * Shared internal page layout shell for all five LAA Committee submenu pages.
 * Matches the LAF 3.0 internal page layout, Back to Home control,
 * breadcrumb navigation, and theme palette.
 */
export default function CommitteePageLayout({
  eyebrow = "LAA COMMITTEE DIRECTORY",
  title,
  accentTitle,
  description,
  countLabel,
  children,
}) {
  const fullTitle = accentTitle ? `${title} ${accentTitle}` : title;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [fullTitle]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141416] font-sans selection:bg-[#D4AF37]/30 relative">
      {/* Subtle Architectural Blueprint Grid */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(212, 175, 55, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(212, 175, 55, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: "44px 44px",
          }}
        />
        <div className="hidden lg:block absolute left-[4%] top-0 bottom-0 w-px bg-[#D4AF37]/20" />
        <div className="hidden lg:block absolute right-[4%] top-0 bottom-0 w-px bg-[#D4AF37]/20" />
      </div>

      {/* Compact Top Breadcrumb Bar */}
      <div className="relative z-10 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#D4AF37]/25 py-3.5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#D8232A] hover:bg-[#b91c1c] transition-colors rounded-full px-4 py-1.5 shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 sm:gap-2 text-[11px] font-mono tracking-widest text-neutral-500 uppercase"
          >
            <Link to="/" className="hover:text-[#D8232A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-neutral-600">LAA Committee</span>
            <ChevronRight className="w-3 h-3 text-[#D4AF37]" />
            <span className="font-bold text-[#D8232A]">{fullTitle}</span>
          </nav>
        </div>
      </div>

      {/* Main Page Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-11">
        {/* Compact Page Header */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 sm:mb-10 pb-6 border-b border-[#E7E2DA]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="h-2 w-2 rounded-full bg-[#D8232A]" />
                <span className="text-[11px] font-mono font-bold tracking-[0.24em] uppercase text-[#D8232A]">
                  LAF 3.0 · {eyebrow}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#141416] leading-[1.12]">
                {title}
                {accentTitle && (
                  <>
                    {" "}
                    <span className="italic font-serif font-normal text-[#D8232A]">
                      {accentTitle}
                    </span>
                  </>
                )}
              </h1>

              <div className="mt-3 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#D8232A] to-[#D4AF37]" />

              {description && (
                <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
                  {description}
                </p>
              )}
            </div>

            {countLabel && (
              <div className="self-start md:self-auto shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#D4AF37]/40 shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                <span className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-[#141416]">
                  {countLabel}
                </span>
              </div>
            )}
          </div>
        </motion.header>

        {/* Category Content */}
        {children}
      </div>
    </div>
  );
}
