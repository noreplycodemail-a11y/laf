import TeamPageLayout from "../../components/team/TeamPageLayout";
import TeamMembersGrid from "../../components/team/TeamMembersGrid";
import { corporateCommitteeData } from "../../data/lafTeamData";

export default function CorporateCommitteeTeamPage() {
  return (
    <TeamPageLayout
      eyebrow="INDUSTRY & PARTNERSHIPS"
      title="Corporate"
      accentTitle="Committee"
      description="Members of the LAF 3.0 Corporate Committee supporting industry collaboration and partnerships."
      countLabel={`${String(corporateCommitteeData.length).padStart(2, "0")} Members`}
    >
      <TeamMembersGrid members={corporateCommitteeData} columns="6" />
    </TeamPageLayout>
  );
}
