import TeamMemberCard from "./TeamMemberCard";

/**
 * Responsive grid for team members with balanced column presets
 * depending on group size.
 */
export default function TeamMembersGrid({ members, columns = "auto" }) {
  if (!members || members.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E7E2DA] py-12 px-6 text-center">
        <p className="font-serif text-lg text-neutral-600">
          Member directory data is currently unavailable.
        </p>
      </div>
    );
  }

  let gridClass = "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5";

  if (columns === "3" || (columns === "auto" && members.length <= 3)) {
    gridClass = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto";
  } else if (columns === "4" || (columns === "auto" && members.length === 4)) {
    gridClass = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto";
  } else if (columns === "6" || (columns === "auto" && members.length === 6)) {
    gridClass = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 max-w-4xl mx-auto";
  } else if (columns === "7" || (columns === "auto" && members.length <= 8)) {
    gridClass = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto";
  }

  return (
    <div className={`grid ${gridClass} gap-4 sm:gap-5 lg:gap-6`}>
      {members.map((member, index) => (
        <TeamMemberCard key={member.id || member.name} member={member} index={index} />
      ))}
    </div>
  );
}
