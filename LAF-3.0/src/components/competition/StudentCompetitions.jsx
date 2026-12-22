import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STUDENT_COMPETITIONS } from "../../data/studentCompetitionsData";
import StudentCompetitionSection from "./StudentCompetitionSection";

gsap.registerPlugin(ScrollTrigger);

const StudentCompetitions = ({ onRegisterClick }) => {
  const headerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".sc-header-reveal", {
        yPercent: 100,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 86%",
          once: true,
        },
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-labelledby="student-competitions-heading"
      className="relative bg-[#FAF8F5]/85 py-10 sm:py-14 border-t border-[#E7E2DA]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Section Introduction */}
        <div
          ref={headerRef}
          className="mx-auto max-w-2xl text-center pb-6 sm:pb-8"
        >
          {/* Champagne-Gold Decorative Lines & Subtle Architectural Arch Motif */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-3 mb-3.5"
          >
            <span className="h-px w-12 sm:w-20 bg-[#C8A96A]/65" />
            <svg
              width="22"
              height="16"
              viewBox="0 0 22 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#C8A96A] shrink-0"
            >
              <path
                d="M2 15V9C2 4.58172 6.02944 1 11 1C15.9706 1 20 4.58172 20 9V15"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path
                d="M6 15V9.5C6 7.01472 8.23858 5 11 5C13.7614 5 16 7.01472 16 9.5V15"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />
            </svg>
            <span className="h-px w-12 sm:w-20 bg-[#C8A96A]/65" />
          </div>

          <div className="overflow-hidden">
            <h2
              id="student-competitions-heading"
              className="sc-header-reveal font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-medium tracking-[0.06em] uppercase text-[#171717]"
            >
              STUDENT COMPETITIONS
            </h2>
          </div>

          <div className="overflow-hidden mt-2">
            <p className="sc-header-reveal text-sm sm:text-base text-neutral-600 leading-relaxed">
              Explore a series of design and creative challenges for
              architecture students at LAF 3.0.
            </p>
          </div>
        </div>

        {/* Alternating Competition Sections with Thin Horizontal Dividers */}
        <div className="divide-y divide-[#E7E2DA]">
          {STUDENT_COMPETITIONS.map((competition) => (
            <StudentCompetitionSection
              key={competition.id}
              competition={competition}
              onRegisterClick={onRegisterClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentCompetitions;
