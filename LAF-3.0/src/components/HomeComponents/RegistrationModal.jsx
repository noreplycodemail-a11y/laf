import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Download, FileText, X } from 'lucide-react';
import './ArtContestModal.css';
import registerPoster from '../../assets/images/Register-poster.webp';
import brochurePdf from '../../assets/lafpdf/lafbroucher.pdf';

const RegistrationModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => setIsOpen(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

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
        setIsOpen(false);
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

    const dialog = document.getElementById('laf-registration-dialog');
    dialog?.addEventListener('keydown', handleKeyDown);

    return () => {
      dialog?.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen]);

  const handleRegisterClick = () => {
    setIsOpen(false);
    navigate('/register');
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      className="art-contest-backdrop fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <section
        id="laf-registration-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="LAF 3.0 Registration"
        className="art-contest-dialog flex max-h-[92dvh] w-full max-w-[550px] flex-col overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-white shadow-2xl"
      >
        <div className="h-1 w-full shrink-0 bg-[#D8232A]" />

        <div className="flex h-9 shrink-0 items-center justify-end bg-white px-2">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close Registration popup"
            className="inline-flex size-8 items-center justify-center rounded-full border border-black/10 bg-black/60 text-white shadow-md transition-colors hover:bg-[#D8232A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8232A] cursor-pointer"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-white">
          <img
            src={registerPoster}
            alt="Lucknow Architecture Festival 3.0 Registration Poster"
            className="h-auto max-h-[calc(92dvh-132px)] w-auto max-w-full object-contain max-[639px]:max-h-[calc(92dvh-190px)]"
          />
        </div>

        <div className="grid shrink-0 grid-cols-1 gap-2.5 bg-black p-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleRegisterClick}
            className="group flex h-full w-full items-center justify-between gap-2.5 rounded-lg bg-[#D8232A] px-3.5 py-2.5 text-left text-white transition-all hover:bg-[#BF1E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <FileText aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span>
                <span className="block text-xs font-extrabold uppercase tracking-wide">
                  Register Now
                </span>
                <span className="block text-[10px] text-white/85">
                  Fill the registration form
                </span>
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
            />
          </button>

          <a
            href={brochurePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/60 bg-[#FAF8F5] px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#171717] transition-all hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <Download
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#B77A27]"
            />
            <span>Download Brochure</span>
          </a>
        </div>
      </section>
    </div>,
    document.body,
  );
};

export default RegistrationModal;
