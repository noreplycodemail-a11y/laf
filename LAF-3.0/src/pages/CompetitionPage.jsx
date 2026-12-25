import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowLeft, ChevronRight } from "lucide-react";
import highlightBg from "../assets/images/h-bg.webp";
import { ALL_COMPETITIONS } from "../data/studentCompetitionsData";
import CompetitionCarousel from "../components/competition/CompetitionCarousel";
import ArtContestModal from "../components/HomeComponents/ArtContestModal";
import StudentCompetitionModal from "../components/competition/StudentCompetitionModal";

const CompetitionPage = () => {
  const [isArtModalOpen, setIsArtModalOpen] = useState(false);
  const [selectedArtGroup, setSelectedArtGroup] = useState(null);
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".comp-heading-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".comp-card-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleViewContest = (competition, group = null) => {
    if (competition.isArtContest) {
      setSelectedArtGroup(group);
      setIsArtModalOpen(true);
    } else {
      setSelectedCompetition(competition);
    }
  };

  const handleCloseArtModal = () => {
    setIsArtModalOpen(false);
    setSelectedArtGroup(null);
  };

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#FAF8F5] text-[#171717] font-sans selection:bg-[#D8232A] selection:text-white"
      style={{
        backgroundImage: `url(${highlightBg})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top center",
        backgroundSize: "100% auto",
      }}
    >
      <section className="relative isolate overflow-hidden bg-[#FAF8F5]/80 pt-4 pb-10 sm:pt-6 sm:pb-12">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          {/* Breadcrumb Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-7">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full bg-[#D8232A] hover:bg-[#BF1E24] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500"
            >
              <Link to="/" className="hover:text-[#D8232A] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
              <span className="text-[#D8232A]">Competition</span>
            </nav>
          </div>

          {/* Centered Page Heading */}
          <div className="mx-auto max-w-2xl text-center mb-6 sm:mb-8">
            <div
              aria-hidden="true"
              className="comp-heading-reveal flex items-center justify-center gap-3 mb-3"
            >
              <span className="h-px w-12 sm:w-20 bg-[#C8A96A]/70" />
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
              <span className="h-px w-12 sm:w-20 bg-[#C8A96A]/70" />
            </div>

            <h1 className="comp-heading-reveal font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-tight text-[#171717]">
              Student <span className="text-[#D8232A]">Competitions</span>
            </h1>
          </div>

          {/* Two-Card Competition Carousel */}
          <CompetitionCarousel
            competitions={ALL_COMPETITIONS}
            onViewContest={handleViewContest}
            isModalOpen={isArtModalOpen || Boolean(selectedCompetition)}
          />
        </div>
      </section>

      <ArtContestModal
        open={isArtModalOpen}
        onClose={handleCloseArtModal}
        selectedGroup={selectedArtGroup}
      />

      {selectedCompetition && (
        <StudentCompetitionModal
          competition={selectedCompetition}
          onClose={() => setSelectedCompetition(null)}
        />
      )}
    </div>
  );
};

export default CompetitionPage;
