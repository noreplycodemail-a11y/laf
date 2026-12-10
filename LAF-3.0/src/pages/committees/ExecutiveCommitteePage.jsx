import CommitteePageLayout from "../../components/committees/CommitteePageLayout";
import {
  ExecutiveCommitteeSection,
  executiveCommitteeMembers,
} from "../../components/HomeComponents/CorporateCommitteePage";

export default function ExecutiveCommitteePage() {
  return (
    <CommitteePageLayout
      eyebrow="ASSOCIATION GOVERNANCE"
      title="Executive"
      accentTitle="Committee"
      description="Executive committee members driving the initiatives and programs of the Lucknow Architects Association."
      countLabel={`${String(executiveCommitteeMembers.length).padStart(2, "0")} Members`}
    >
      <ExecutiveCommitteeSection className="mb-6" />
    </CommitteePageLayout>
  );
}
