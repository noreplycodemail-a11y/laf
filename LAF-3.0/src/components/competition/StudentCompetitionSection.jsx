import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Calendar, Medal, Trophy } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const StudentCompetitionSection = ({ competition, onRegisterClick }) => {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const numberRef = useRef(null);

  const isImageRight = competition.imagePosition === "right";

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const triggerConfig = {
        trigger: sectionRef.current,
        start: "top 82%",
        once: true,
      };

      if (imageWrapRef.current) {
        const fromClip = isImageRight
          ? "inset(0 0 0 100%)"
          : "inset(0 100% 0 0)";

        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: fromClip, opacity: 0.35 },
          {
            clipPath: "inset(0 0% 0 0%)",
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: triggerConfig,
          }
        );
      }

      if (numberRef.current) {
        gsap.from(numberRef.current, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: triggerConfig,
        });
      }

      gsap.from(".sc-content-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerConfig,
      });

      gsap.from(".sc-prize-item", {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: triggerConfig,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isImageRight]);

  return (
    <article
      ref={sectionRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 sm:py-12"
    >
      {/* Image Column */}
      <div
        className={`lg:col-span-6 ${isImageRight ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="relative mx-auto max-w-[580px] lg:max-w-none">
          {/* Offset Red Decorative Accent */}
          <div
            aria-hidden="true"
            className={`absolute -bottom-2.5 sm:-bottom-3 w-24 sm:w-28 h-24 sm:h-28 rounded-[20px] bg-[#D8232A]/15 border border-[#D8232A]/30 ${
              isImageRight
                ? "-right-2.5 sm:-right-3"
                : "-left-2.5 sm:-left-3"
            }`}
          />

          {/* Thin White Image Frame */}
          <div
            ref={imageWrapRef}
            className="group/img relative z-10 overflow-hidden rounded-[20px] border border-[#E7E2DA] bg-white p-2 sm:p-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.06)]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-neutral-100">
              <img
                src={competition.image}
                alt={competition.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/img:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content Column */}
      <div
        className={`lg:col-span-6 space-y-5 ${
          isImageRight ? "lg:order-1" : "lg:order-2"
        }`}
      >
        {/* Number & Heading Row */}
        <div className="flex items-start gap-4 sm:gap-5">
          <span
            ref={numberRef}
            aria-hidden="true"
            className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-none tracking-tight text-[#C8A96A]/55 select-none shrink-0 pt-0.5"
          >
            {competition.number}
          </span>

          <div className="space-y-1.5">
            <p className="sc-content-reveal text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#D8232A]">
              {competition.eyebrow}
            </p>
            <h3 className="sc-content-reveal font-serif text-2xl sm:text-3xl lg:text-[2.15rem] font-medium leading-[1.15] tracking-tight text-[#171717]">
              {competition.title}
            </h3>
            {competition.theme && (
              <p className="sc-content-reveal text-xs sm:text-sm font-semibold text-neutral-700 pt-0.5">
                Theme: {competition.theme}
              </p>
            )}
          </div>
        </div>

        <p className="sc-content-reveal text-sm sm:text-base leading-relaxed text-neutral-600 max-w-xl">
          {competition.description}
        </p>

        {/* Horizontal Prize Row */}
        <div className="sc-content-reveal border-y border-[#E7E2DA] py-3.5">
          <div className="flex flex-wrap items-center gap-y-3 sm:flex-nowrap sm:divide-x sm:divide-[#E7E2DA]">
            {competition.prizes.map((prize, idx) => {
              const Icon = prize.type === "trophy" ? Trophy : Medal;
              return (
                <div
                  key={prize.label}
                  className={`sc-prize-item flex items-center gap-2.5 pr-4 sm:px-4 ${
                    idx === 0 ? "sm:pl-0" : ""
                  } ${idx === competition.prizes.length - 1 ? "sm:pr-0" : ""}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D8232A]/10 text-[#D8232A]">
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500 leading-none">
                      {prize.label}
                    </p>
                    <p className="text-sm font-bold text-[#171717] mt-1 leading-none">
                      {prize.amount}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Deadline & CTA */}
        <div className="sc-content-reveal flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700">
            <Calendar className="w-4 h-4 text-[#D8232A] shrink-0" />
            <span>
              Registration Deadline:{" "}
              <strong className="font-semibold text-[#171717]">
                {competition.deadline}
              </strong>
            </span>
          </div>

          <button
            type="button"
            onClick={() => onRegisterClick?.(competition)}
            className="group inline-flex items-center gap-2 rounded-full bg-[#D8232A] hover:bg-[#BF1E24] px-6 py-3 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(216,35,42,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
          >
            <span>{competition.buttonLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default StudentCompetitionSection;
