import CommitteePageLayout from "../../components/committees/CommitteePageLayout";
import {
  OfficeBearersSection,
  officeBearersMembers,
} from "../../components/HomeComponents/CorporateCommitteePage";

export default function OfficeBearersPage() {
  return (
    <CommitteePageLayout
      eyebrow="ASSOCIATION LEADERSHIP"
      title="Office"
      accentTitle="Bearers"
      description="Elected office bearers leading the Lucknow Architects Association."
      countLabel={`${String(officeBearersMembers.length).padStart(2, "0")} Members`}
    >
      <OfficeBearersSection className="mb-6" />
    </CommitteePageLayout>
  );
}
