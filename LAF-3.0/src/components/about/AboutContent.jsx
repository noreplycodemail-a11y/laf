import React from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  TrendingUp,
  Users,
  Award,
  Landmark,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import secAboutImg from "../../assets/images/sec-about.webp";
import lafLogo from "../../assets/images/logo.webp";

// High-resolution official history logos
import laf1Logo from "../../assets/images/laf1_logo.webp";
import laf2Logo from "../../assets/images/laf2_logo.webp";
import laf3Logo from "../../assets/images/logo.webp";

// Authentic event photos
import historyPhoto1 from "../../assets/images/history_group_hd.webp";
import historyPhoto2 from "../../assets/images/history_photo_2.webp";
import historyPhoto3 from "../../assets/images/history_photo_3.webp";

const editions = [
  {
    id: "laf-1",
    edition: "LAF 1.0",
    year: "2022",
    dates: "4–6 November 2022",
    venue: "Ekana International Stadium, Lucknow",
    title: "Avirbhav – Lucknow Architecture Festival 2022",
    logo: laf1Logo,
    photo: historyPhoto1,
    accentColor: "#1C1917",
    barColor: "bg-[#1C1917]",
    badgeBg: "bg-[#1C1917]",
    description:
      "Lucknow Architecture Festival (LAF) has emerged as an important platform for the architecture, design, construction and urban-development fraternity of Uttar Pradesh. The first major edition, “Avirbhav - Lucknow Architecture Festival 2022,” was held from 4–6 November 2022 at Ekana International Stadium, Lucknow. Organised by the Lucknow Architects Association (LAA) in association with industry and knowledge partners, the three-day festival brought together eminent architects, academicians, government representatives and industry leaders. Major attractions included an extensive design and lifestyle exhibition with 80+ exhibitors, the Tana-Bana symposium, architecture design competition, Best Thesis Awards, heritage walk, art and cultural programmes, film screening and workshops on sustainable materials and practices.",
    speakers:
      "Eminent speakers included Ar. Habeeb Khan, Ar. Salil Ranadive, Dr. M. Kailasa Rao, Ar. Jai Kartikeya, Ar. Shubhrajit Das, Ar. Rajesh Advani, Ar. Biju Kuriakose, Ar. Amit Gupta and Ar. Britta Knobel, among others.",
    highlights: ["80+ Exhibitors", "Tana-Bana Symposium", "Best Thesis Awards", "Heritage Walk"],
    isUpcoming: false,
  },
  {
    id: "laf-2",
    edition: "LAF 2.0",
    year: "2025",
    dates: "10–12 January 2025",
    venue: "Ekana International Stadium, Lucknow",
    title: "Sustainable Urban Development & SCR Vision",
    logo: laf2Logo,
    photo: historyPhoto2,
    accentColor: "#1C1917",
    barColor: "bg-[#1C1917]",
    badgeBg: "bg-[#1C1917]",
    description:
      "Building on the success of 2022, Lucknow Architecture Festival 2.0 (LAF 2.0) was organised from 10–12 January 2025 at Ekana International Stadium, Lucknow with a stronger focus on sustainable urban development and the future of Lucknow and the State Capital Region (SCR). The festival featured a large Build Expo with 100+ participating companies, knowledge sessions, panel discussions, workshops, heritage and urban sketching activities, architecture competitions, student model-making and photography competitions, cultural programmes and networking events.",
    speakers:
      "The programme brought together senior government officials, architects, planners, academicians and industry leaders, including Dr. Balkar Singh, Divakar Tripathi (Retd. IAS), Inderjit Singh, Ar. Sabina Singh, Ar. Shubhra Mittal, Ar. Rajesh Advani, Ar. Sanjay Kavinde, Ar. Gurmeet Sangha Rai and Prof. Shubhrajit Das, among others. The event was kickstarted with the auspicious Sunderkand Path by the renowned Shri Rasraj Ji Maharaj, while the second day was inaugurated by Hon'ble MSME Minister Shri Rakesh Sachan. The three-day festival concluded with the valedictory ceremony graced by Hon'ble Deputy Chief Minister Shri Brajesh Pathak, marking the successful culmination of LAF 2.0 and reinforcing its vision for a more sustainable, resilient and future-ready Lucknow and State Capital Region.",
    highlights: ["100+ Participating Companies", "Build Expo", "Knowledge Sessions", "Valedictory by Dy. CM"],
    isUpcoming: false,
  },
  {
    id: "laf-3",
    edition: "LAF 3.0",
    year: "2027",
    dates: "22–24 January 2027",
    venue: "Lucknow, Uttar Pradesh",
    title: "The Next Chapter – Lucknow Architecture Festival 3.0",
    logo: laf3Logo,
    photo: historyPhoto3,
    accentColor: "#D8232A",
    barColor: "bg-[#D8232A]",
    badgeBg: "bg-[#D8232A]",
    description:
      "Together, the 2022 and 2025 editions established LAF as a multidisciplinary platform connecting architecture, urban planning, construction, interiors, technology, sustainability, policy, academia and industry. With the participation of prominent government dignitaries, professional institutions, corporate partners, sponsors, exhibitors and students, the festival has evolved beyond a conventional architecture conference into a comprehensive celebration of Lucknow's architectural heritage, contemporary design and vision for sustainable urban growth.",
    speakers:
      "Featuring a grand congregation of industry leaders, global keynote architects, urban think tanks, policy makers, leading infrastructure brands, students and creative practitioners.",
    highlights: ["Global Conclave", "Urban Think Tank", "Vision SCR – UP", "Empowering Students"],
    isUpcoming: true,
  },
];

const AboutContent = () => {
  return (
    <div className="w-full font-sans text-[#181818]">
      {/* ========================================================================= */}
      {/* 1. ABOUT UTTAR PRADESH SECTION (Section 2 - Exact Content & sec-about.PNG) */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] border-b border-[#E7E2DA] overflow-hidden">
        {/* Architectural Watermark Grid */}
        <div
          className="absolute inset-0 opacity-[0.25] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(120, 90, 40, 0.07) 1px, transparent 1px),
              linear-gradient(90deg, rgba(120, 90, 40, 0.07) 1px, transparent 1px)
            `,
            backgroundSize: "44px 44px",
          }}
        />

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[52fr_48fr] gap-8 lg:gap-10 items-stretch">
            
            {/* Left Content Area */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col justify-between"
            >
              <div>
                {/* Header Badges matching Home Theme */}
                <div className="inline-flex items-center gap-2 mb-5">
                  <span className="px-3.5 py-1 bg-[#D8232A] text-white font-mono text-xs sm:text-[13px] font-bold uppercase tracking-wider rounded-md shadow-xs">
                    ABOUT
                  </span>
                  <span className="px-3.5 py-1 bg-[#171717] text-white font-serif text-xs sm:text-sm font-bold uppercase tracking-wider rounded-md shadow-xs">
                    UTTAR PRADESH
                  </span>
                </div>

                {/* Editorial Title */}
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#171717] leading-[1.15] mb-5">
                  A Confluence of Heritage, Infrastructure &amp;{" "}
                  <span className="italic font-serif text-[#D8232A]">
                    Economic Surge
                  </span>
                </h2>

                {/* Paragraphs */}
                <div className="space-y-4 text-neutral-700 text-base sm:text-[16.5px] leading-[1.75] font-normal">
                  <p>
                    The economic trend has consequently developed into a magnet for
                    real estate. The state&apos;s lifestyle and amenities are improving
                    because of these advancements. Being the state&apos;s capital,
                    Lucknow has enormous potential. As a result of increases in per
                    capita income, productivity, favourable market prices, and large
                    credit flow in the city, demand for branded consumer goods and
                    property has recently surged.
                  </p>

                  <p>
                    Being a hub of heritage as well as a fast emerging economy, it
                    attracts an influx of people from all surrounding cities,
                    districts and villages. Lucknow offers a distinctive business
                    philosophy that combines the city&apos;s rich cultural heritage with
                    contemporary business methods.
                  </p>
                </div>
              </div>

              <div className="mt-5 px-4 py-3.5 rounded-xl bg-white border border-[#E7E2DA] shadow-xs">
                <p className="text-sm sm:text-[15px] font-semibold text-neutral-900 leading-relaxed flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#D8232A] mt-2 shrink-0 animate-pulse" />
                  <span>
                    With the highest density of young population, UP is the
                    richest state when we talk about demographic resources.
                  </span>
                </p>
              </div>
            </motion.div>

            {/* Right Visual Area: Heritage Artwork Card */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col"
            >
              <div className="relative flex-1 w-full p-3.5 sm:p-4 rounded-2xl bg-white border border-[#D4AF37]/40 shadow-[0_6px_24px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden">
                {/* Section About Image */}
                <div className="relative flex-1 min-h-[260px] w-full rounded-xl overflow-hidden border border-[#E7E2DA] bg-[#FAF8F5] group">
                  <img
                    src={secAboutImg}
                    alt="Uttar Pradesh Heritage and Architecture"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-mono drop-shadow-md">
                    <span className="font-semibold">✦ Uttar Pradesh Heritage</span>
                    <span className="text-[11px] text-white/80">Architecture &amp; Growth</span>
                  </div>
                </div>

                {/* Festival Logo Footer */}
                <div className="relative z-10 pt-3.5 px-1.5 w-full flex items-center justify-between border-t border-neutral-100 mt-3.5 shrink-0">
                  <div className="flex items-center gap-3">
                    <img
                      src={lafLogo}
                      alt="Lucknow Architecture Festival 3.0"
                      className="h-10 sm:h-11 w-auto object-contain"
                    />
                    <div>
                      <div className="text-[11px] font-mono font-bold tracking-[0.15em] uppercase text-[#D8232A]">
                        LUCKNOW ARCHITECTURE FESTIVAL
                      </div>
                      <div className="text-xs font-medium text-neutral-600">
                        Shaping the Future of Uttar Pradesh
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 3 Core Highlight Cards (Full-Width Row Below Both Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 mt-8">
            <div className="flex items-center gap-3.5 px-4 py-3.5 lg:h-[88px] rounded-xl bg-white border border-[#E7E2DA] shadow-xs">
              <div className="w-10 h-10 rounded-full bg-[#D8232A]/10 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-[#D8232A]" />
              </div>
              <div className="w-px h-9 bg-[#E7E2DA] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-neutral-900 uppercase tracking-wide">
                  Fast-Emerging Economy
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5 leading-snug">
                  Prime magnet for real estate &amp; capital
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 px-4 py-3.5 lg:h-[88px] rounded-xl bg-white border border-[#E7E2DA] shadow-xs">
              <div className="w-10 h-10 rounded-full bg-[#D8232A]/10 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-[#D8232A]" />
              </div>
              <div className="w-px h-9 bg-[#E7E2DA] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-neutral-900 uppercase tracking-wide">
                  Demographic Wealth
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5 leading-snug">
                  Highest density of vibrant youth in India
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 px-4 py-3.5 lg:h-[88px] rounded-xl bg-white border border-[#E7E2DA] shadow-xs">
              <div className="w-10 h-10 rounded-full bg-[#D8232A]/10 flex items-center justify-center shrink-0">
                <Landmark className="w-5 h-5 text-[#D8232A]" />
              </div>
              <div className="w-px h-9 bg-[#E7E2DA] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-neutral-900 uppercase tracking-wide">
                  Cultural Capital
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5 leading-snug">
                  Historic legacy meeting modern enterprise
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. FESTIVAL EDITIONS & LEGACY (LAF 1.0, 2.0, 3.0 Timeline & History)      */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-24 bg-[#FAF8F5] overflow-hidden">
        {/* Section Header */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 mb-14 sm:mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-3"
          >
            <span className="w-10 sm:w-16 h-px bg-[#D8232A]/40" />
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.3em] uppercase text-[#D8232A]">
              FESTIVAL LEGACY &amp; EDITIONS
            </span>
            <span className="w-10 sm:w-16 h-px bg-[#D8232A]/40" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold tracking-tight text-[#171717] leading-tight"
          >
            The Evolution of{" "}
            <span className="italic font-serif text-[#D8232A]">
              Lucknow Architecture Festival
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed"
          >
            Documenting the transformative milestones of North India&apos;s premier design,
            architecture and urban conclave from its inception in 2022 to the vision for 2027.
          </motion.p>
        </div>

        {/* Editions Cards List */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
          {editions.map((item) => {
            const isUpcoming = item.isUpcoming;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`relative bg-white rounded-3xl border ${
                  isUpcoming
                    ? "border-2 border-[#D8232A]/35 shadow-[0_10px_35px_rgba(216,35,42,0.08)]"
                    : "border-[#E7E2DA] shadow-[0_6px_24px_rgba(0,0,0,0.04)]"
                } hover:shadow-[0_16px_40px_rgba(216,35,42,0.1)] transition-all duration-300 overflow-hidden`}
              >
                {/* Top Colored Accent Stripe */}
                <div className={`h-1.5 w-full ${item.barColor}`} />

                {isUpcoming && (
                  <div className="px-5 sm:px-7 lg:px-8 pt-4 flex justify-start sm:justify-end">
                    <div className="px-3.5 py-1 rounded-full bg-[#D8232A] text-white text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase shadow-md inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      UPCOMING EVENT • UNDER PLANNING
                    </div>
                  </div>
                )}

                <div
                  className={
                    isUpcoming
                      ? "px-5 pb-5 pt-3 sm:px-7 sm:pb-7 sm:pt-3 lg:px-8 lg:pb-8 lg:pt-3"
                      : "p-5 sm:p-7 lg:p-8"
                  }
                >
                  <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,43fr)_minmax(0,57fr)] gap-6 lg:gap-8 lg:items-stretch">
                    
                    {/* Left Column (~43%): Heading, Date & Location, and Festival Image */}
                    <div className="flex flex-col lg:h-full">
                      {/* Edition Badge & Logo Header */}
                      <div className="flex items-start gap-3 mb-3.5">
                        <img
                          src={item.logo}
                          alt={item.edition}
                          className="h-12 sm:h-14 w-auto object-contain rounded-lg p-1 bg-white border border-[#E7E2DA] shadow-xs shrink-0"
                        />
                        <div className="min-w-0">
                          <span
                            className={`inline-block text-xs font-mono font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full text-white ${item.badgeBg}`}
                          >
                            {item.edition} • {item.year}
                          </span>
                          <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#171717] mt-1 leading-tight">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      {/* Venue and Dates Info */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] text-neutral-600 font-mono py-2.5 border-y border-neutral-100 mb-4">
                        <span className="flex items-center gap-1.5 text-neutral-800 font-semibold">
                          <Calendar className="w-4 h-4 text-[#D8232A] shrink-0" />
                          <span>{item.dates}</span>
                        </span>
                        <span className="text-neutral-300 hidden sm:inline">•</span>
                        <span className="flex items-center gap-1.5 text-neutral-800 font-semibold">
                          <MapPin className="w-4 h-4 text-[#D8232A] shrink-0" />
                          <span>{item.venue}</span>
                        </span>
                      </div>

                      {/* Festival Image */}
                      <div className="relative rounded-2xl overflow-hidden border border-[#E7E2DA] shadow-md group bg-[#FAF8F5] aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[245px]">
                        <img
                          src={item.photo}
                          alt={`${item.edition} Event Photography`}
                          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-3 left-4 right-4 text-white text-xs font-mono font-medium drop-shadow-md flex items-center justify-between">
                          <span>✦ {item.edition} Photo Archive</span>
                          <span className="text-[11px] text-white/80">Lucknow</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column (~57%): Description, Speakers Box, and Highlight Badges */}
                    <div className="flex flex-col lg:h-full">
                      {/* Main Detailed Description */}
                      <p className="text-neutral-700 text-sm sm:text-base leading-[1.8] font-normal mb-4 text-justify">
                        {item.description}
                      </p>

                      {/* Speakers & Dignitaries Callout */}
                      <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] mb-4 lg:flex-1 flex flex-col justify-center">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#D8232A] font-mono mb-1.5 flex items-center gap-2">
                          <Award className="w-4 h-4 text-[#D8232A] shrink-0" />
                          <span>Eminent Speakers, Leadership &amp; Dignitaries</span>
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-medium">
                          {item.speakers}
                        </p>
                      </div>

                      {/* Highlight Chips */}
                      <div className="flex flex-wrap items-center gap-2">
                        {item.highlights.map((h, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E7E2DA] text-neutral-800 text-[11px] font-semibold tracking-wide shadow-xs"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#D8232A] shrink-0" />
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default AboutContent;