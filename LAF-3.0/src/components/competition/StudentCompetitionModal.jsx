import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, FileText, X } from "lucide-react";
import "../HomeComponents/ArtContestModal.css";

const StudentCompetitionModal = ({ competition, onClose }) => {
  const isOpen = Boolean(competition);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements = dialogRef.current.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const dialog = dialogRef.current;
    dialog?.addEventListener("keydown", handleKeyDown);

    return () => {
      dialog?.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen, onClose]);

  if (!competition) return null;

  return createPortal(
    <div
      className="art-contest-backdrop fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <section
        ref={dialogRef}
        id="student-competition-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`${competition.title} poster`}
        className="art-contest-dialog flex max-h-[90dvh] w-fit min-w-[min(455px,calc(100vw-24px))] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl"
      >
        <div className="h-1 w-full shrink-0 bg-[#D8232A]" />
        <div className="flex h-8 shrink-0 items-center justify-end bg-white px-1.5">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${competition.title} popup`}
            className="inline-flex size-7 items-center justify-center rounded-full border border-black/10 bg-black/60 text-white shadow-md transition-colors hover:bg-[#D8232A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8232A] cursor-pointer"
          >
            <X aria-hidden="true" size={16} />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-white px-2.5 sm:px-5">
          <img
            src={competition.posterImage}
            alt={`${competition.title} poster`}
            className="block h-auto max-h-[calc(90dvh-110px)] w-auto max-w-full object-contain max-[639px]:max-h-[calc(90dvh-160px)]"
          />
        </div>

        <footer className="grid shrink-0 grid-cols-1 gap-2.5 bg-[#111111] px-3 py-2.5 sm:grid-cols-2 sm:px-4">
          <a
            href={competition.pdfHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#FAF8F5] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#171717] transition-colors duration-200 hover:bg-[#EFEAE2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <FileText
              aria-hidden="true"
              size={15}
              className="text-[#D8232A] shrink-0"
            />
            <span>Download Guidelines</span>
          </a>

          <a
            href={competition.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#D8232A] px-3 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#bd1e25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Register Now</span>
            <ArrowUpRight
              aria-hidden="true"
              size={15}
              className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </footer>
      </section>
    </div>,
    document.body
  );
};

export default StudentCompetitionModal;
