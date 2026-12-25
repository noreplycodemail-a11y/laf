import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  ChevronDown,
  Download,
  Eye,
  Medal,
  Trophy,
} from "lucide-react";

const CompetitionCard = ({ competition, onViewContest }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const isArtContestCard = competition.id === "art-contest-2027";
  const isExhibitionPavilionCard = competition.id === "architectural-design";
  const hasDropdown = isArtContestCard || isExhibitionPavilionCard;

  useEffect(() => {
    if (!isDropdownOpen) return undefined;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isDropdownOpen]);

  const handleSelectArtGroup = (group) => {
    setIsDropdownOpen(false);
    onViewContest(competition, group);
  };

  return (
    <div className="relative h-full">
      <article className="group relative z-10 flex h-full min-h-[555px] flex-col overflow-hidden rounded-[22px] border-[1.5px] border-[#C2A36B] bg-[#FFFDF7] shadow-[0_10px_28px_rgba(104,78,34,0.08)] transition-all duration-400 hover:-translate-y-1 hover:border-[#A8884E] hover:shadow-[0_16px_36px_rgba(104,78,34,0.14)]">
        {/* Short red decorative accent along top-left edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-0 z-20 h-1 w-14 rounded-b-full bg-[#D8232A]"
        />

        {/* Image with ~10px padding, rounded corners, and subtle golden outline */}
        <div className="p-2.5 pb-0 shrink-0">
          <div className="relative h-[260px] sm:h-[268px] w-full overflow-hidden rounded-2xl border border-[#C2A36B]/55 bg-neutral-100">
            <img
              src={competition.image}
              alt={competition.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
            />
            <span className="absolute left-3 top-3 inline-block rounded-full border border-[#C2A36B]/50 bg-[#FAF8F5]/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#D8232A] shadow-xs">
              {competition.eyebrow}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6 pt-4">
          <div className="space-y-1.5">
            <h3 className="font-serif text-[24px] sm:text-[25px] font-medium leading-snug text-[#171717]">
              {competition.title}
            </h3>
            {competition.theme && (
              <p className="text-xs font-semibold text-[#D8232A]">
                Theme: {competition.theme}
              </p>
            )}
            <p className="text-xs sm:text-[13px] leading-[1.6] text-neutral-700">
              {competition.description}
            </p>
          </div>

          {/* Champagne-Beige Info Box: Prizes / Eligibility & Deadline + Clickable QR */}
          <div className="mt-3.5 flex items-center justify-between gap-2.5 rounded-xl bg-[#F2E9D9] p-3">
            <div className="min-w-0 flex-1 space-y-2">
              {competition.prizes ? (
                <div className="space-y-1.5">
                  {competition.prizes.map((prize) => {
                    const Icon = prize.type === "trophy" ? Trophy : Medal;
                    return (
                      <div key={prize.label} className="flex items-center gap-1.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-white/80 text-[#D8232A]">
                          <Icon className="h-3 w-3" />
                        </span>
                        <p className="truncate text-[11px] text-neutral-700">
                          <span className="font-semibold text-neutral-600">
                            {prize.label}:
                          </span>{" "}
                          <strong className="font-bold text-[#171717]">
                            {prize.amount}
                          </strong>
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-1">
                  {competition.highlights?.map((item) => (
                    <p
                      key={item.label}
                      className="truncate text-[11px] text-neutral-700"
                    >
                      <span className="font-semibold text-neutral-600">
                        {item.label}:
                      </span>{" "}
                      <strong className="font-bold text-[#171717]">
                        {item.value}
                      </strong>
                    </p>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-1.5 border-t border-[#C2A36B]/30 pt-1.5 text-[11px] text-neutral-700">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#D8232A]" />
                <span className="truncate">
                  Deadline:{" "}
                  <strong className="font-semibold text-[#171717]">
                    {competition.deadline}
                  </strong>
                </span>
              </div>
            </div>

            {competition.qrImage && (
              <a
                href={competition.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Scan or click to register for ${competition.title}`}
                className="group/qr flex shrink-0 flex-col items-center border-l border-[#C2A36B]/35 pl-2.5 transition-transform duration-200 hover:scale-[1.03] cursor-pointer"
              >
                <div className="rounded-lg bg-white p-1 shadow-xs border border-[#C2A36B]/30 group-hover/qr:border-[#D8232A]/60 transition-colors">
                  <img
                    src={competition.qrImage}
                    alt={`${competition.title} registration QR code`}
                    className="h-[70px] w-[70px] object-contain block"
                  />
                </div>
                <span className="mt-1 text-[9px] font-bold uppercase tracking-wider text-[#D8232A]">
                  Scan / Register
                </span>
              </a>
            )}
          </div>

          {/* Bottom Aligned Buttons (44px height) */}
          <div className="mt-auto pt-4 flex items-center gap-2.5">
            <a
              href="https://forms.gle/JiFG46tCRi2pxwAXA"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D8232A] bg-transparent px-3 text-[11px] font-bold uppercase tracking-wider text-[#D8232A] transition-colors duration-300 hover:bg-[#D8232A]/8 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 shrink-0" />
              <span>View Contest</span>
            </a>

            {hasDropdown ? (
              <div ref={dropdownRef} className="relative flex-1">
                {isDropdownOpen && (
                  <div
                    role="menu"
                    aria-label={
                      isArtContestCard
                        ? "Select Art Contest group"
                        : "Select Exhibition Pavilion download option"
                    }
                    className="absolute bottom-full left-0 right-0 z-30 mb-2 overflow-hidden rounded-xl border border-[#C2A36B] bg-[#FFFDF7] p-1.5 shadow-[0_12px_28px_rgba(104,78,34,0.18)]"
                  >
                    {isArtContestCard ? (
                      <>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleSelectArtGroup("junior")}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[11px] font-semibold text-[#171717] transition-colors hover:bg-[#D8232A] hover:text-white cursor-pointer"
                        >
                          <span>Junior Group — Classes 5 to 8</span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleSelectArtGroup("senior")}
                          className="mt-1 flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[11px] font-semibold text-[#171717] transition-colors hover:bg-[#D8232A] hover:text-white cursor-pointer"
                        >
                          <span>Senior Group — Classes 9 to 12</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onViewContest(competition);
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[11px] font-semibold text-[#171717] transition-colors hover:bg-[#D8232A] hover:text-white cursor-pointer"
                        >
                          <span>Exhibition Pavilion</span>
                        </button>
                        <a
                          href="/design-site.kml"
                          download="design-site.kml"
                          role="menuitem"
                          onClick={() => setIsDropdownOpen(false)}
                          className="mt-1 flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[11px] font-semibold text-[#171717] transition-colors hover:bg-[#D8232A] hover:text-white cursor-pointer"
                        >
                          <span>Design Site</span>
                        </a>
                      </>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="menu"
                  className="w-full h-11 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D8232A] hover:bg-[#BF1E24] px-3 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-colors duration-300 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>Download</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onViewContest(competition)}
                className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D8232A] hover:bg-[#BF1E24] px-3 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-colors duration-300 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>Download</span>
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};

const CompetitionCarousel = ({ competitions, onViewContest }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {competitions.map((competition) => (
        <div key={competition.id} className="comp-card-reveal h-full">
          <CompetitionCard
            competition={competition}
            onViewContest={onViewContest}
          />
        </div>
      ))}
    </div>
  );
};

export default CompetitionCarousel;
