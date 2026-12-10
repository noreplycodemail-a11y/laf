import TeamPageLayout from "../../components/team/TeamPageLayout";
import SupportingOrganizationsGrid from "../../components/team/SupportingOrganizationsGrid";
import { supportingOrganizationsData } from "../../data/lafTeamData";

export default function SupportingOrganizationsPage() {
  return (
    <TeamPageLayout
      eyebrow="INSTITUTIONAL ALLIANCES"
      title="Supporting"
      accentTitle="Organizations"
      description="The Lucknow Architecture Festival has collaborated with various organisations working in close tandem."
      countLabel={`${String(supportingOrganizationsData.length).padStart(2, "0")} Organizations`}
    >
      <SupportingOrganizationsGrid organizations={supportingOrganizationsData} />
    </TeamPageLayout>
  );
}
