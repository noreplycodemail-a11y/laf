import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, FileText, X } from 'lucide-react';
import './ArtContestModal.css';

const registrations = [
  {
    title: 'Junior Registration',
    classes: 'Classes 5 to 8',
    href: '/ART_CONTEST_JUNIOR.pdf',
  },
  {
    title: 'Senior Registration',
    classes: 'Classes 9 to 12',
    href: '/ART_CONTEST_SENIOR.pdf',
  },
];

const registerNowLink = 'https://forms.gle/JiFG46tCRi2pxwAXA';

const ArtContestModal = ({ open, onClose, selectedGroup }) => {
  const isControlled = typeof open === 'boolean';
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = isControlled ? open : internalOpen;
  const closeButtonRef = useRef(null);

  const handleClose = () => {
    if (isControlled) {
      onClose?.();
    } else {
      setInternalOpen(false);
    }
  };

  useEffect(() => {
    if (isControlled) return undefined;
    const timer = window.setTimeout(() => setInternalOpen(true), 1000);
    return () => window.clearTimeout(timer);
  }, [isControlled]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = event.currentTarget.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const dialog = document.getElementById('art-contest-dialog');
    dialog?.addEventListener('keydown', handleKeyDown);

    return () => {
      dialog?.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="art-contest-backdrop fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
    >
      <section
        id="art-contest-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Art Contest registrations"
        className="art-contest-dialog flex max-h-[90dvh] w-fit min-w-[min(455px,calc(100vw-24px))] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl"
      >
        <div className="h-1 w-full shrink-0 bg-[#D8232A]" />
        <div className="flex h-8 shrink-0 items-center justify-end bg-white px-1.5">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Close Art Contest popup"
            className="inline-flex size-7 items-center justify-center rounded-full border border-black/10 bg-black/60 text-white shadow-md transition-colors hover:bg-[#D8232A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8232A]"
          >
            <X aria-hidden="true" size={16} />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-white px-2.5 sm:px-5">
          <img
            src="/images/ART_POSTER 2027 FINAL.webp"
            alt="Lucknow Architecture Festival 3.0 Art Contest poster"
            className="block h-auto max-h-[calc(90dvh-110px)] w-auto max-w-full object-contain max-[639px]:max-h-[calc(90dvh-160px)]"
          />
        </div>
        <footer className="grid shrink-0 grid-cols-1 gap-2.5 bg-[#111111] px-3 py-2.5 sm:grid-cols-2 sm:px-4">
          {selectedGroup === 'junior' || selectedGroup === 'senior' ? (
            <>
              {(selectedGroup === 'junior' ? [registrations[0]] : [registrations[1]]).map(
                ({ title, classes, href }) => (
                  <a
                    key={title}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[44px] items-center justify-between gap-2 rounded-lg bg-[#D8232A] px-3 py-1.5 text-left text-white transition-colors duration-200 hover:bg-[#bd1e25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <FileText aria-hidden="true" size={15} className="shrink-0" />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold leading-tight">{title}</span>
                        <span className="mt-0.5 block text-[11px] leading-tight text-white/85">{classes}</span>
                      </span>
                    </span>
                    <ExternalLink aria-hidden="true" size={14} className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ),
              )}
              <a
                href={registerNowLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between gap-2 rounded-lg bg-[#D8232A] px-3 py-1.5 text-left text-white transition-colors duration-200 hover:bg-[#bd1e25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <ExternalLink aria-hidden="true" size={15} className="shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold leading-tight">Register Now</span>
                    <span className="mt-0.5 block text-[11px] leading-tight text-white/85">Online Registration Form</span>
                  </span>
                </span>
                <ExternalLink aria-hidden="true" size={14} className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </>
          ) : (
            registrations.map(({ title, classes, href }) => (
              <a
                key={title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between gap-2 rounded-lg bg-[#D8232A] px-3 py-1.5 text-left text-white transition-colors duration-200 hover:bg-[#bd1e25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <FileText aria-hidden="true" size={15} className="shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold leading-tight">{title}</span>
                    <span className="mt-0.5 block text-[11px] leading-tight text-white/85">{classes}</span>
                  </span>
                </span>
                <ExternalLink aria-hidden="true" size={14} className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))
          )}
        </footer>
      </section>
    </div>,
    document.body,
  );
};

export default ArtContestModal;
