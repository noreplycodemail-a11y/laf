import TeamPageLayout from "../../components/team/TeamPageLayout";
import TeamMembersGrid from "../../components/team/TeamMembersGrid";
import { convenorsData } from "../../data/lafTeamData";

export default function ConvenorsPage() {
  return (
    <TeamPageLayout
      eyebrow="FESTIVAL LEADERSHIP"
      title="Convenors"
      description="Festival convenors leading the vision and organization of Lucknow Architecture Festival 3.0."
      countLabel={`${String(convenorsData.length).padStart(2, "0")} Convenors`}
    >
      <TeamMembersGrid members={convenorsData} columns="4" />
    </TeamPageLayout>
  );
}
