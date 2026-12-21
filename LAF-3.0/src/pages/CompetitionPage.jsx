import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import {
  ArrowLeft,
  ChevronRight,
  Calendar,
  Clock,
  MapPin,
  Hourglass,
  Palette,
  Award,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import artPoster from "../assets/images/art-1.jpg";
import highlightBg from "../assets/images/h-bg.webp";
import ArtContestModal from "../components/HomeComponents/ArtContestModal";

const EVENT_DETAILS = [
  {
    icon: Calendar,
    label: "Event Date",
    value: "24 January 2027",
  },
  {
    icon: Clock,
    label: "Timing",
    value: "11:00 AM – 1:00 PM",
  },
  {
    icon: MapPin,
    label: "Venue",
    value: "Ekana International Stadium, Lucknow",
  },
  {
    icon: Hourglass,
    label: "Registration Deadline",
    value: "15 January 2027",
  },
];

const COMPETITION_HIGHLIGHTS = [
  {
    icon: Palette,
    title: "Junior Group",
    subtitle: "Classes 5 to 8",
  },
  {
    icon: Award,
    title: "Senior Group",
    subtitle: "Classes 9 to 12",
  },
  {
    icon: Sparkles,
    title: "Free Registration",
    subtitle: "Attractive prizes for winners",
  },
];

const CompetitionPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sectionRef = useRef(null);
  const posterWrapRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".comp-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      if (posterWrapRef.current) {
        gsap.fromTo(
          posterWrapRef.current,
          { clipPath: "inset(0 0 100% 0)", opacity: 0.25 },
          {
            clipPath: "inset(0 0 0% 0)",
            opacity: 1,
            duration: 0.95,
            delay: 0.15,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="min-h-screen bg-[#FAF8F5] text-[#171717] font-sans selection:bg-[#D8232A] selection:text-white"
      style={{
        backgroundImage: `url(${highlightBg})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top center",
        backgroundSize: "100% auto",
      }}
    >
      {/* Main Art Competition Section */}
      <section
        ref={sectionRef}
        className="relative isolate overflow-hidden bg-[#FAF8F5]/80 pt-5 pb-12 sm:pt-7 sm:pb-16"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          {/* Minimal Breadcrumb (Matching Highlights Page) */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-7 sm:mb-8"
          >
            <Link
              to="/"
              className="hover:text-[#D8232A] transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-[#D8232A]">Competition</span>
          </nav>

          {/* Two-Column Editorial Layout (~55% Left / ~45% Right) */}
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="comp-reveal inline-flex items-center gap-2 rounded-full border border-[#E7E2DA] bg-white/90 px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#D8232A] shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>LAF 3.0 — CELEBRATING YOUNG CREATIVITY</span>
              </div>

              <div className="space-y-2.5">
                <h1 className="comp-reveal font-serif text-[2.6rem] sm:text-5xl lg:text-[4rem] leading-[1.02] tracking-tight text-[#171717]">
                  Every Stroke.
                  <span className="block text-[#D8232A]">A New Story.</span>
                </h1>

                <h2 className="comp-reveal text-base sm:text-lg font-bold tracking-tight text-[#171717] pt-1">
                  Art Contest 2027
                </h2>

                <p className="comp-reveal max-w-xl text-sm sm:text-base leading-relaxed text-neutral-600">
                  An opportunity for young minds to express their imagination
                  through art, creativity and the architectural spirit of
                  Lucknow.
                </p>
              </div>

              {/* Event Details (Clean Two-Column Layout) */}
              <div className="comp-reveal grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-y border-[#E7E2DA] py-4">
                {EVENT_DETAILS.map((detail) => {
                  const Icon = detail.icon;
                  return (
                    <div key={detail.label} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D8232A]/10 text-[#D8232A]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                          {detail.label}
                        </p>
                        <p className="text-sm font-semibold text-[#171717] mt-0.5">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Presentation-Only Red CTA Button */}
              <div className="comp-reveal pt-1">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D8232A] hover:bg-[#BF1E24] px-6 py-3 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(216,35,42,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
                >
                  <span>View Contest &amp; Register</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Image Feature */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                ref={posterWrapRef}
                className="relative w-full max-w-[580px] overflow-hidden rounded-[24px] border border-[#E7E2DA] bg-white p-2.5 shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
              >
                <div className="overflow-hidden rounded-[18px]">
                  <img
                    src={artPoster}
                    alt="LAF 3.0 Art Contest 2027 Poster"
                    className="w-full h-auto block object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1 text-[10px] sm:text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-[#D8232A]">
                    <Palette className="h-3.5 w-3.5" /> Art &amp; Architecture
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-neutral-700">
                    <Calendar className="h-3.5 w-3.5 text-[#D8232A]" /> 24
                    January 2027
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Horizontal Highlights Strip */}
          <div className="comp-reveal mt-8 sm:mt-10 border-t border-[#E7E2DA] pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x md:divide-[#E7E2DA]">
              {COMPETITION_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 md:px-6 first:md:pl-0 last:md:pr-0"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E7E2DA] bg-white text-[#D8232A] shadow-xs">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#171717]">
                        {item.title}
                      </p>
                      <p className="text-xs text-neutral-600">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ArtContestModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default CompetitionPage;
