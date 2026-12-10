import CommitteePageLayout from "../../components/committees/CommitteePageLayout";
import { MentorAndPatronsShowcase } from "../../components/HomeComponents/AboutLAASection";

export default function MentorsAndPatronsPage() {
  return (
    <CommitteePageLayout
      eyebrow="LAA GUIDANCE"
      title="Mentors and"
      accentTitle="Patrons"
      description="Senior mentors and patrons guiding Lucknow Architects Association and LAF 3.0."
      countLabel="05 Leaders"
    >
      <MentorAndPatronsShowcase className="mt-2 sm:mt-4 mb-6" />
    </CommitteePageLayout>
  );
}
