import TeamPageLayout from "../../components/team/TeamPageLayout";
import TeamMembersGrid from "../../components/team/TeamMembersGrid";
import { coordinatorsData } from "../../data/lafTeamData";

export default function CoordinatorsPage() {
  return (
    <TeamPageLayout
      eyebrow="EVENT OPERATIONS"
      title="Coordinators"
      description="Event coordinators overseeing execution and coordination across LAF 3.0."
      countLabel={`${String(coordinatorsData.length).padStart(2, "0")} Coordinators`}
    >
      <TeamMembersGrid members={coordinatorsData} />
    </TeamPageLayout>
  );
}
