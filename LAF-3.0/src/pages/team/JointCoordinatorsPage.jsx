import TeamPageLayout from "../../components/team/TeamPageLayout";
import TeamMembersGrid from "../../components/team/TeamMembersGrid";
import { jointCoordinatorsData } from "../../data/lafTeamData";

export default function JointCoordinatorsPage() {
  return (
    <TeamPageLayout
      eyebrow="FESTIVAL COORDINATION"
      title="Joint"
      accentTitle="Coordinators"
      description="Joint coordinators supporting festival planning, coordination, and community engagement for LAF 3.0."
      countLabel={`${String(jointCoordinatorsData.length).padStart(2, "0")} Members`}
    >
      <TeamMembersGrid members={jointCoordinatorsData} />
    </TeamPageLayout>
  );
}
