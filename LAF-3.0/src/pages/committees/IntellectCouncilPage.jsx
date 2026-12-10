import CommitteePageLayout from "../../components/committees/CommitteePageLayout";
import {
  IntellectCouncilSection,
  intellectCouncilMembers,
} from "../../components/HomeComponents/CorporateCommitteePage";

export default function IntellectCouncilPage() {
  return (
    <CommitteePageLayout
      eyebrow="ADVISORY COUNCIL"
      title="Intellect"
      accentTitle="Council"
      description="Distinguished architects and thought leaders on the LAA Intellect Council."
      countLabel={`${String(intellectCouncilMembers.length).padStart(2, "0")} Members`}
    >
      <IntellectCouncilSection className="mb-6" />
    </CommitteePageLayout>
  );
}
