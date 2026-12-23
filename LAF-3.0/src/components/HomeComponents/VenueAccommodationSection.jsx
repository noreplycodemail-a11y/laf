import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  MapPin,
  Calendar,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  QrCode,
} from "lucide-react";
import ekanaImg from "../../assets/images/image (14).webp";
import centrumImg from "../../assets/images/centrum.jpg";
import damsonImg from "../../assets/images/damson.jpg";

const SLIDES = [
  {
    id: "ekana",
    eyebrow: "OFFICIAL EVENT VENUE",
    heading: "Ekana International Stadium",
    description:
      "Bharat Ratna Shri Atal Bihari Vajpayee Ekana International Stadium — hosting the 3rd edition of the Lucknow Architecture Festival.",
    address:
      "Sector 7, Gomti Nagar, Amar Shaheed Path, Lucknow, Uttar Pradesh – 226010.",
    detailLabel: "Event Dates",
    detailValue: "22, 23 and 24 January 2027",
    image: ekanaImg,
    imageAlt:
      "Bharat Ratna Shri Atal Bihari Vajpayee Ekana International Stadium, Lucknow",
    ctaLabel: "Get Directions",
    ctaUrl: "https://maps.app.goo.gl/UQLY4PHADL96UGU86",
    mapsUrl: "https://maps.app.goo.gl/UQLY4PHADL96UGU86",
    qrLabel: "Scan for Venue Directions",
  },
  {
    id: "centrum",
    eyebrow: "ACCOMMODATION",
    heading: "The Centrum",
    description:
      "Experience refined hospitality with elegant rooms, exceptional dining and wellness facilities.",
    address: "Pocket 7, Sector C, Sushant Golf City, Lucknow – 226030.",
    detailLabel: "Amenities",
    detailValue: "Swimming Pool, Spa, Fine Dining and Free Wi-Fi",
    image: centrumImg,
    imageAlt: "The Centrum Hotel, Sushant Golf City, Lucknow",
    ctaLabel: "Visit Hotel Website",
    ctaUrl: "https://thecentrum.in/",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=The+Centrum+Pocket+7+Sector+C+Sushant+Golf+City+Lucknow+226030",
    qrLabel: "Scan for Hotel Location",
  },
  {
    id: "damson-plum",
    eyebrow: "ACCOMMODATION",
    heading: "Hotel Damson Plum",
    description:
      "Enjoy spacious accommodation, contemporary interiors and rooftop leisure facilities.",
    address:
      "Sector B-2, Plot No. F-1, Amar Shaheed Path, Golf City, Lucknow – 226030.",
    detailLabel: "Amenities",
    detailValue: "Infinity Pool, Fitness Centre, Restaurant and Free Wi-Fi",
    image: damsonImg,
    imageAlt: "Hotel Damson Plum, Golf City, Lucknow",
    ctaLabel: "Visit Hotel Website",
    ctaUrl: "https://www.hoteldamsonplum.com/",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Damson+Plum+Sector+B-2+Plot+F-1+Golf+City+Lucknow+226030",
    qrLabel: "Scan for Hotel Location",
  },
];

const VenueAccommodationSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const imageWrapRef = useRef(null);
  const contentRef = useRef(null);

  const currentSlide = SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(0 100% 0 0)", opacity: 0.4 },
          {
            clipPath: "inset(0 0% 0 0)",
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }
    });

    return () => ctx.revert();
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      aria-label="Venue and Accommodation"
      className="relative bg-[#FAF8F5] py-12 sm:py-16 border-t border-[#E7E2DA]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-[0.22em] uppercase text-[#D8232A]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>VENUE &amp; ACCOMMODATION</span>
            </span>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#141416] tracking-tight">
              Your Stay at <span className="text-[#D8232A]">LAF 3.0</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-xl">
              Discover our festival venue and accommodation options in Lucknow.
            </p>
          </div>

          {/* Slide Counter & Arrows */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-500">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(SLIDES.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E2DA] bg-white text-[#141416] transition-colors hover:border-[#D8232A] hover:text-[#D8232A] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E2DA] bg-white text-[#141416] transition-colors hover:border-[#D8232A] hover:text-[#D8232A] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Two-Column Slider Container */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="bg-white rounded-2xl border border-[#E7E2DA] p-5 sm:p-7 shadow-[0_3px_14px_rgba(20,20,22,0.03)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Side: Property Image (~55%) */}
            <div className="lg:col-span-7 order-1">
              <div
                ref={imageWrapRef}
                className="relative h-64 sm:h-80 lg:h-[380px] w-full rounded-xl overflow-hidden border border-[#E7E2DA] bg-[#FAF8F5]"
              >
                {currentSlide.image ? (
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.imageAlt}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FAF8F5] to-[#F1ECE2]">
                    <MapPin className="w-8 h-8 text-[#D8232A] mb-2" />
                    <p className="font-serif text-lg font-bold text-[#141416]">
                      {currentSlide.heading}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Property image pending in assets
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold block">
                    Lucknow, Uttar Pradesh
                  </span>
                  <span className="font-serif text-base sm:text-lg font-semibold">
                    {currentSlide.heading}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: Property Details (~45%) */}
            <div ref={contentRef} className="lg:col-span-5 order-2 space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-[0.22em] uppercase text-[#D8232A]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{currentSlide.eyebrow}</span>
                </span>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#141416] leading-snug">
                  {currentSlide.heading}
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  {currentSlide.description}
                </p>
              </div>

              <div className="space-y-3 border-y border-[#E7E2DA] py-4">
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#D8232A]">
                    Address
                  </p>
                  <p className="text-sm text-neutral-700 mt-0.5 leading-relaxed">
                    {currentSlide.address}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#D8232A] flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" />
                    <span>{currentSlide.detailLabel}</span>
                  </p>
                  <p className="text-sm font-semibold text-[#141416] mt-0.5">
                    {currentSlide.detailValue}
                  </p>
                </div>
              </div>

              {/* Location QR + CTA */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <a
                  href={currentSlide.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D8232A] hover:bg-[#BF1E24] text-white text-xs font-bold uppercase tracking-wider shadow-xs hover:shadow-md transition-all"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={currentSlide.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={currentSlide.qrLabel}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-3 py-2 text-xs text-neutral-700 hover:border-[#D8232A] transition-colors"
                >
                  <QrCode className="w-5 h-5 text-[#D8232A]" />
                  <span className="text-[11px] font-semibold">
                    {currentSlide.qrLabel}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Minimal Progress Indicators */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.heading}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? "w-8 bg-[#D8232A]"
                    : "w-2.5 bg-[#E7E2DA] hover:bg-[#D4AF37]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VenueAccommodationSection;
