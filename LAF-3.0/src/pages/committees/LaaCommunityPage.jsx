import CommitteePageLayout from "../../components/committees/CommitteePageLayout";
import { LaaCommitteesGrid } from "../../components/HomeComponents/AboutLAASection";

export default function LaaCommunityPage() {
  return (
    <CommitteePageLayout
      eyebrow="FRATERNITY & NETWORK"
      title="LAA"
      accentTitle="Community"
      description="Community directory for the Lucknow Architects Association."
    >
      <LaaCommitteesGrid />
    </CommitteePageLayout>
  );
}
