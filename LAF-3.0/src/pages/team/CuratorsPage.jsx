import TeamPageLayout from "../../components/team/TeamPageLayout";
import TeamMembersGrid from "../../components/team/TeamMembersGrid";
import { curatorsData } from "../../data/lafTeamData";

export default function CuratorsPage() {
  return (
    <TeamPageLayout
      eyebrow="CURATORIAL TEAM"
      title="Curators"
      description="Lead curators and core committee members shaping the exhibitions, themes, and dialogues at LAF 3.0."
      countLabel={`${String(curatorsData.length).padStart(2, "0")} Members`}
    >
      <TeamMembersGrid members={curatorsData} columns="7" />
    </TeamPageLayout>
  );
}
