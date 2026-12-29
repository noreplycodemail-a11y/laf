import { motion } from "framer-motion";

/**
 * Reusable member card preserving LAF 3.0's curved arch portrait frame,
 * balanced alignment, and restrained hover/reveal motion.
 */
export default function TeamMemberCard({ member, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.035, 0.32),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex flex-col items-center text-center bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#D8232A]/50 px-4 py-6 shadow-[0_3px_14px_rgba(20,20,22,0.03)] hover:shadow-[0_12px_28px_rgba(216,35,42,0.1)] hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full"
    >
      {/* Subtle Top Gold Accent Hairline */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent opacity-60 group-hover:via-[#D8232A] group-hover:opacity-100 transition-all duration-300" />

      {/* Curved Arch Portrait Frame */}
      <div className="relative w-28 h-32 sm:w-32 sm:h-36 rounded-t-full border-2 border-[#D8232A] bg-[#FAF8F5] overflow-hidden flex items-end justify-center shadow-2xs group-hover:shadow-[0_6px_20px_rgba(216,35,42,0.18)] transition-all duration-300 shrink-0">
        <img
          src={member.image}
          alt={member.name}
          className={`w-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ${member.imgClass || "h-[86%]"}`}
          loading="lazy"
        />
      </div>

      {/* Member Info */}
      <div className="mt-4 w-full flex-1 flex flex-col items-center justify-between">
        <h2 className="font-serif font-bold text-sm sm:text-base text-[#141416] group-hover:text-[#D8232A] transition-colors leading-snug">
          {member.name}
        </h2>

        {member.role && (
          <p className="mt-2 inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#D4AF37]/35 font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-wider text-neutral-700 group-hover:border-[#D8232A]/30 group-hover:text-[#D8232A] transition-colors">
            {member.role}
          </p>
        )}
      </div>
    </motion.article>
  );
}
