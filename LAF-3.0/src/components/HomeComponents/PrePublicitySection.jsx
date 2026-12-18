import React from "react";
import { motion } from "framer-motion";

/* ==========================================================================
   CUSTOM PIXEL-PERFECT SVG ICONS (Now in Brand Red Theme)
   ========================================================================== */

// 1. Calendar Icon
const CalendarIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <rect x="7" y="10" width="34" height="31" rx="6" />
    <line x1="7" y1="18" x2="41" y2="18" />
    <path d="M15 6v7M33 6v7" />
    <circle cx="15" cy="25" r="1.5" fill="currentColor" />
    <circle cx="24" cy="25" r="1.5" fill="currentColor" />
    <circle cx="33" cy="25" r="1.5" fill="currentColor" />
    <circle cx="15" cy="33" r="1.5" fill="currentColor" />
    <circle cx="24" cy="33" r="1.5" fill="currentColor" />
    <circle cx="33" cy="33" r="1.5" fill="currentColor" />
  </svg>
);

// 2. AV Van with Megaphone Icon
const VanIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 32V20a3 3 0 0 1 3-3h18l7 5v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z" />
    <path d="M28 17v8h7" />
    <circle cx="15" cy="35" r="3.5" />
    <circle cx="29" cy="35" r="3.5" />
    <path d="M16 17l6-6v6Z" />
    <line x1="22" y1="14" x2="24" y2="14" />
    <path d="M27 11a4.5 4.5 0 0 1 0 6" />
    <path d="M30 9a8 8 0 0 1 0 10" />
  </svg>
);

// 3. Billboard / Hoarding Icon
const BillboardIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="9" width="36" height="22" rx="3" />
    <rect x="9" y="12" width="30" height="16" rx="1.5" strokeDasharray="3 2" />
    <line x1="16" y1="31" x2="16" y2="40" />
    <line x1="32" y1="31" x2="32" y2="40" />
    <line x1="12" y1="40" x2="20" y2="40" />
    <line x1="28" y1="40" x2="36" y2="40" />
    <line x1="16" y1="34" x2="24" y2="31" />
    <line x1="32" y1="34" x2="24" y2="31" />
  </svg>
);

// 4. Leaflets / Flyers Icon
const LeafletIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="14" y="7" width="26" height="29" rx="3" />
    <rect x="8" y="12" width="26" height="29" rx="3" fill="#FFF9EB" />
    <rect x="12" y="16" width="18" height="11" rx="1.5" />
    <path d="M13 24l4-3 5 4 4-2.5 4 2.5" />
    <circle cx="16" cy="19.5" r="1.2" fill="currentColor" />
    <line x1="12" y1="31" x2="26" y2="31" />
    <line x1="12" y1="35" x2="22" y2="35" />
  </svg>
);

// 5. Radio Icon
const RadioIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="14" width="36" height="24" rx="5" />
    <circle cx="29" cy="26" r="6.5" />
    <circle cx="29" cy="26" r="2.5" />
    <line x1="12" y1="20" x2="19" y2="20" />
    <line x1="12" y1="26" x2="19" y2="26" />
    <line x1="12" y1="32" x2="19" y2="32" />
    <line x1="14" y1="14" x2="24" y2="6" />
    <circle cx="24" cy="6" r="1.5" fill="currentColor" />
    <path d="M28 5.5a4 4 0 0 1 3 3.5" />
    <path d="M30 3a7 7 0 0 1 5 6" />
  </svg>
);

// 6. Newspaper Icon
const NewspaperIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="7" y="8" width="34" height="32" rx="3.5" />
    <rect x="11" y="12" width="26" height="7.5" rx="1.5" fill="#D8232A" stroke="none" />
    <text x="24" y="18" fill="#FFFFFF" fontSize="6" fontWeight="900" letterSpacing="0.08em" textAnchor="middle" fontFamily="sans-serif">
      NEWS
    </text>
    <rect x="11" y="23" width="10" height="13" rx="1.5" />
    <line x1="24" y1="24" x2="37" y2="24" />
    <line x1="24" y1="28" x2="37" y2="28" />
    <line x1="24" y1="32" x2="37" y2="32" />
    <line x1="24" y1="36" x2="33" y2="36" />
  </svg>
);

// 7. Mall & Market Storefront Icon
const StoreMallIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 20v18a2 2 0 0 0 2 2h28a2 2 0 0 0 2-2V20" />
    <path d="M6 14h36l-3 7H9L6 14Z" />
    <path d="M12 14v7M18 14v7M24 14v7M30 14v7M36 14v7" />
    <path d="M20 40v-10h8v10" />
    <rect x="11.5" y="25" width="5.5" height="7" rx="1" />
    <rect x="31" y="25" width="5.5" height="7" rx="1" />
  </svg>
);

// 8. Open Book / Advertorials Icon
const OpenBookIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 35c-4-3-8-4-15-4v-18c7 0 11 1 15 4 4-3 8-4 15-4v18c-7 0-11 1-15 4Z" />
    <line x1="24" y1="13" x2="24" y2="35" />
    <line x1="13" y1="19" x2="20" y2="20" />
    <line x1="13" y1="24" x2="20" y2="25" />
    <line x1="13" y1="29" x2="19" y2="30" />
    <line x1="28" y1="20" x2="35" y2="19" />
    <line x1="28" y1="25" x2="35" y2="24" />
    <line x1="28" y1="30" x2="34" y2="29" />
  </svg>
);

// 9. Press Conference Icon
const PressConferenceIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 27l-2 13h24l-2-13" />
    <line x1="10" y1="27" x2="38" y2="27" />
    <circle cx="24" cy="13" r="4.5" />
    <path d="M17 27v-3.5a7 7 0 0 1 14 0V27" />
    <line x1="20" y1="27" x2="21.5" y2="21" />
    <circle cx="21.5" cy="20" r="1.3" fill="currentColor" />
    <line x1="28" y1="27" x2="26.5" y2="21" />
    <circle cx="26.5" cy="20" r="1.3" fill="currentColor" />
    <line x1="24" y1="27" x2="24" y2="20" />
    <circle cx="24" cy="19.2" r="1.3" fill="currentColor" />
  </svg>
);

// 10. Social Media 4-Grid Icon (Now Red Theme)
const SocialMediaIcon = () => (
  <div className="grid grid-cols-2 gap-0.5 w-[28px] h-[28px] sm:w-[32px] sm:h-[32px]">
    <div className="bg-[#D8232A] rounded-[4px] flex items-center justify-center text-white text-[10px] font-bold font-sans shadow-xs">
      f
    </div>
    <div className="bg-[#D8232A] rounded-[4px] flex items-center justify-center text-white p-0.5 shadow-xs">
      <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
      </svg>
    </div>
    <div className="bg-[#D8232A] rounded-[4px] flex items-center justify-center text-white text-[8.5px] font-bold font-sans shadow-xs">
      𝕏
    </div>
    <div className="bg-[#D8232A] rounded-[4px] flex items-center justify-center text-white text-[8.5px] font-bold font-sans shadow-xs">
      in
    </div>
  </div>
);

// 11. SMS / Email Blasting Icon
const EmailBlastIcon = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5 sm:w-6 sm:h-6 text-[#D8232A]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="20" x2="13" y2="20" strokeWidth="2" />
    <line x1="3" y1="25" x2="12" y2="25" strokeWidth="2.5" />
    <line x1="6" y1="30" x2="14" y2="30" strokeWidth="2" />
    <rect x="15" y="14" width="27" height="20" rx="3.5" />
    <path d="M15 16.5l13.5 10 13.5-10" />
    <path d="M15 32l9.5-7.5M42 32l-9.5-7.5" />
  </svg>
);

/* ==========================================================================
   DATA ITEMS (bgColor changed to match red theme)
   ========================================================================== */

const leftColumnItems = [
  { icon: CalendarIcon, bgColor: "bg-red-50", text: "Pre-publicity will start 7–10 days prior to the event" },
  { icon: VanIcon, bgColor: "bg-red-50", text: "2 AV Vans will cover the entire potential market" },
  { icon: BillboardIcon, bgColor: "bg-red-50", text: "Hoarding, Banners, Posters, etc. will be put across City & nearby" },
  { icon: LeafletIcon, bgColor: "bg-red-50", text: "Lucky draw leaflets will be distributed through Newspaper Ads, Inserts, Pre-promotion Vans, etc." },
  { icon: RadioIcon, bgColor: "bg-red-50", text: "Radio jingles & Ads" },
];

const rightColumnItems = [
  { icon: NewspaperIcon, bgColor: "bg-red-50", text: "Newspaper Ads" },
  { icon: StoreMallIcon, bgColor: "bg-red-50", text: "Mall & Market activation" },
  { icon: OpenBookIcon, bgColor: "bg-red-50", text: "Publicity through advertorials and editorials" },
  { icon: PressConferenceIcon, bgColor: "bg-red-50", text: "Press conference" },
  { icon: SocialMediaIcon, bgColor: "bg-red-50", text: "Social Media promotion via Facebook, Instagram, Twitter, LinkedIn etc." },
];

const centeredItem = { icon: EmailBlastIcon, bgColor: "bg-red-50", text: "SMS/E-mail blasting and many more" };

/* ==========================================================================
   PRE-PUBLICITY & OUTREACH SECTION COMPONENT
   ========================================================================== */

const PrePublicitySection = () => {
  return (
    <section
      id="pre-publicity"
      className="relative overflow-hidden bg-[#FAF8F5] text-[#171717] pt-6 sm:pt-8 pb-16 sm:pb-20 font-sans border-t border-[#E8E2D8]"
    >
      <span id="outreach" className="absolute -top-24 pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-[0.32]" style={{ backgroundImage: `linear-gradient(rgba(217, 119, 6, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(217, 119, 6, 0.08) 1px, transparent 1px)`, backgroundSize: "36px 36px" }} />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* SECTION HEADER */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-8 sm:mb-12 flex flex-col items-center justify-center gap-1.5">
          <h2 className="bg-[#D8232A] text-white px-3.5 py-1 text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight inline-block leading-tight">
            Pre-Publicity & Outreach
          </h2>
        </motion.div>

        {/* MAIN CARD CONTAINER */}
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="bg-white rounded-[24px] sm:rounded-[32px] border border-[#E8E2D8] p-4 sm:p-6 lg:py-6 lg:px-8 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* LEFT COLUMN */}
            <div className="md:pr-5 lg:pr-8 md:border-r md:border-[#E5E7EB] space-y-1">
              {leftColumnItems.map((item, index) => {
                const IconComponent = item.icon;
                const isLast = index === leftColumnItems.length - 1;
                return (
                  <motion.div key={index} whileHover={{ y: -2, scale: 1.015 }} transition={{ type: "spring", stiffness: 450, damping: 26 }} className={`group relative flex items-center gap-3 sm:gap-3.5 px-3 py-2 sm:py-2.5 rounded-2xl border border-transparent hover:border-[#D8232A]/30 hover:bg-neutral-50 hover:shadow-sm transition-all duration-300 cursor-pointer min-h-[58px] sm:min-h-[64px] border-b border-b-[#E5E7EB] ${isLast ? "md:border-b-0" : ""}`}>
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 group-hover:h-3/4 bg-[#D8232A] rounded-r-full transition-all duration-300" />
                    <div className={`w-10 h-10 sm:w-11 sm:h-11 ${item.bgColor} rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xs`}>
                      <IconComponent />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-neutral-800 group-hover:text-[#D8232A] text-[13.5px] sm:text-[14px] xl:text-[14.5px] leading-snug tracking-normal transition-colors duration-200">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* RIGHT COLUMN */}
            <div className="md:pl-5 lg:pl-8 pt-1 md:pt-0 space-y-1">
              {rightColumnItems.map((item, index) => {
                const IconComponent = item.icon;
                const isLast = index === rightColumnItems.length - 1;
                return (
                  <motion.div key={index} whileHover={{ y: -2, scale: 1.015 }} transition={{ type: "spring", stiffness: 450, damping: 26 }} className={`group relative flex items-center gap-3 sm:gap-3.5 px-3 py-2 sm:py-2.5 rounded-2xl border border-transparent hover:border-[#D8232A]/30 hover:bg-neutral-50 hover:shadow-sm transition-all duration-300 cursor-pointer min-h-[58px] sm:min-h-[64px] border-b border-b-[#E5E7EB] ${isLast ? "md:border-b-0" : ""}`}>
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 group-hover:h-3/4 bg-[#D8232A] rounded-r-full transition-all duration-300" />
                    <div className={`w-10 h-10 sm:w-11 sm:h-11 ${item.bgColor} rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xs`}>
                      <IconComponent />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-neutral-800 group-hover:text-[#D8232A] text-[13.5px] sm:text-[14px] xl:text-[14.5px] leading-snug tracking-normal transition-colors duration-200">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CENTERED BOTTOM ITEM */}
            <div className="md:col-span-2 pt-2 md:pt-4 md:mt-2 md:border-t md:border-[#E5E7EB] flex justify-start md:justify-center">
              <motion.div whileHover={{ y: -2.5, scale: 1.02 }} transition={{ type: "spring", stiffness: 450, damping: 26 }} className="group relative w-full md:w-auto flex md:inline-flex items-center gap-3 sm:gap-3.5 px-3 md:px-8 py-2 sm:py-2.5 rounded-2xl border border-transparent hover:border-[#D8232A]/30 hover:bg-neutral-50 hover:shadow-sm transition-all duration-300 cursor-pointer min-h-[58px] sm:min-h-[64px]">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 group-hover:h-3/4 bg-[#D8232A] rounded-r-full transition-all duration-300" />
                <div className={`w-10 h-10 sm:w-11 sm:h-11 ${centeredItem.bgColor} rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xs`}>
                  <EmailBlastIcon />
                </div>
                <p className="font-semibold text-neutral-800 group-hover:text-[#D8232A] text-[13.5px] sm:text-[14px] xl:text-[14.5px] leading-snug tracking-normal transition-colors duration-200">
                  {centeredItem.text}
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PrePublicitySection;