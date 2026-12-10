import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Calendar,
  ArrowLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import taskLogo from "../assets/images/TASK LOGO BIG PNG.webp";
import laaLogo from "../assets/images/download.webp";
import lucknowImg from "../assets/images/lucknow-img.webp";

const contactCards = [
  {
    id: "task",
    organization: "Task Marketing Solutions",
    role: "Event & Marketing Partner",
    logo: taskLogo,
    logoAlt: "Task Marketing Solutions",
    phoneDisplay: "+91 8874184076",
    phoneHref: "tel:+918874184076",
    email: "info@taskmarketingsolutions.in",
  },
  {
    id: "laa",
    organization: "Lucknow Architects Association",
    role: "Organizing Body",
    logo: laaLogo,
    logoAlt: "Lucknow Architects Association",
    phoneDisplay: "+91 9335210024",
    phoneHref: "tel:+919335210024",
    email: "lucknowarchitects@gmail.com",
  },
];

const VENUE_MAPS_URL = "https://maps.app.goo.gl/UQLY4PHADL96UGU86";

const LocationPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const previousTitle = document.title;
    document.title = "Contact Us | LAF 3.0";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171717] font-sans selection:bg-[#D8232A]/20 relative overflow-x-clip">
      {/* Subtle Architectural Blueprint Grid */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(120, 90, 40, 0.07) 1px, transparent 1px),
              linear-gradient(90deg, rgba(120, 90, 40, 0.07) 1px, transparent 1px)
            `,
            backgroundSize: "44px 44px",
          }}
        />
      </div>

      {/* Top Breadcrumb Bar */}
      <div className="relative z-10 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E7E2DA] py-3.5">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#D8232A] hover:bg-[#BF1E24] transition-colors rounded-full px-4 py-1.5 shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-neutral-500 uppercase"
          >
            <Link to="/" className="hover:text-[#D8232A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-[#D8232A]" />
            <span className="text-[#D8232A] font-bold">Contact Us</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-10 sm:space-y-12">
        {/* Page Heading */}
        <header className="pb-6 border-b border-[#E7E2DA]">
          <div className="flex items-center gap-2 mb-2">
            <span className="h-2 w-2 rounded-full bg-[#D8232A]" />
            <span className="text-[11px] font-mono font-bold tracking-[0.24em] uppercase text-[#D8232A]">
              LAF 3.0 · OFFICIAL CONTACTS
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#141416] leading-[1.12]">
            Contact{" "}
            <span className="italic font-serif font-normal text-[#D8232A]">
              Us
            </span>
          </h1>
          <div className="mt-3 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#D8232A] to-[#D4AF37]" />
          <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
            Connect with us for event participation and queries.
          </p>
        </header>

        {/* Contact Information Cards */}
        <section aria-label="Contact Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {contactCards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#D8232A]/60 p-6 sm:p-7 shadow-[0_3px_14px_rgba(20,20,22,0.03)] hover:shadow-[0_10px_28px_rgba(216,35,42,0.08)] transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E7E2DA]">
                  <div className="h-14 sm:h-16 flex items-center">
                    <img
                      src={card.logo}
                      alt={card.logoAlt}
                      className="h-12 sm:h-14 w-auto max-w-[200px] object-contain"
                    />
                  </div>
                  <div className="sm:text-right">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#D8232A] block">
                      {card.role}
                    </span>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-[#141416] mt-0.5">
                      {card.organization}
                    </h2>
                  </div>
                </div>

                <div className="pt-5 space-y-3.5">
                  <a
                    href={card.phoneHref}
                    className="group flex items-center gap-3.5 rounded-xl px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E2DA] hover:border-[#D8232A]/50 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white border border-[#E7E2DA] flex items-center justify-center text-[#D8232A] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                        Contact Number
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#141416] group-hover:text-[#D8232A] transition-colors">
                        {card.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${card.email}`}
                    className="group flex items-center gap-3.5 rounded-xl px-3 py-2.5 bg-[#FAF8F5] border border-[#E7E2DA] hover:border-[#D8232A]/50 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white border border-[#E7E2DA] flex items-center justify-center text-[#D8232A] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                        Email Address
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#141416] group-hover:text-[#D8232A] transition-colors break-all">
                        {card.email}
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Event Venue Details */}
        <section aria-label="Event Venue Details">
          <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 sm:p-7 shadow-[0_3px_14px_rgba(20,20,22,0.03)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Venue Image */}
              <div className="lg:col-span-5">
                <div className="relative h-56 sm:h-64 lg:h-72 rounded-xl overflow-hidden border border-[#E7E2DA] bg-[#FAF8F5]">
                  <img
                    src={lucknowImg}
                    alt="Bharat Ratna Shri Atal Bihari Vajpayee Ekana International Stadium, Lucknow"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold block">
                      Lucknow, Uttar Pradesh
                    </span>
                    <span className="font-serif text-base sm:text-lg font-semibold">
                      Ekana International Stadium
                    </span>
                  </div>
                </div>
              </div>

              {/* Venue Information */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-[0.22em] uppercase text-[#D8232A]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Event Venue</span>
                  </span>
                  <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#141416] leading-snug">
                    Bharat Ratna Shri Atal Bihari Vajpayee, Ekana International Stadium.
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] p-4">
                    <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#D8232A] mb-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Address</span>
                    </div>
                    <p className="text-sm text-neutral-700 leading-relaxed">
                      Sector 7, Gomti Nagar, Amar Shaheed Path, Lucknow, Uttar Pradesh – 226010.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] p-4">
                    <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#D8232A] mb-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Event Dates</span>
                    </div>
                    <p className="text-base sm:text-lg font-bold text-[#141416] tracking-wide">
                      22 | 23 | 24 January 2027
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={VENUE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D8232A] hover:bg-[#BF1E24] text-white text-xs font-bold uppercase tracking-wider shadow-xs hover:shadow-md transition-all"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration CTA Banner */}
        <section className="pb-6">
          <div className="text-white rounded-[24px] sm:rounded-[32px] p-8 sm:p-12 border border-neutral-800 bg-[#18181B] shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl text-center md:text-left relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#D8232A]/40 text-[#D8232A] text-xs font-mono uppercase tracking-widest font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>LAF 3.0 Registration</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold">
                Join Us in Lucknow for{" "}
                <span className="italic text-[#D8232A]">LAF 3.0</span>
              </h2>
              <p className="text-neutral-400 text-xs sm:text-sm">
                Be a part of Lucknow Architecture Festival 3.0.
              </p>
            </div>

            <div className="flex items-center justify-center relative z-10 shrink-0">
              <Link
                to="/register"
                className="px-6 py-3 rounded-full text-white font-bold text-xs uppercase tracking-wider bg-[#D8232A] hover:bg-[#BF1E24] shadow-md hover:scale-105 transition-all"
              >
                REGISTER FOR LAF 3.0
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LocationPage;
