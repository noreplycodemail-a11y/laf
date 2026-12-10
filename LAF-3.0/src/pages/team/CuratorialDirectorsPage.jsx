import TeamPageLayout from "../../components/team/TeamPageLayout";
import TeamMembersGrid from "../../components/team/TeamMembersGrid";
import { curatorialDirectorsData } from "../../data/lafTeamData";

export default function CuratorialDirectorsPage() {
  return (
    <TeamPageLayout
      eyebrow="CURATORIAL DIRECTION"
      title="Curatorial"
      accentTitle="Directors"
      description="Curatorial directors guiding the architectural programming and festival curation for LAF 3.0."
      countLabel={`${String(curatorialDirectorsData.length).padStart(2, "0")} Directors`}
    >
      <TeamMembersGrid members={curatorialDirectorsData} columns="3" />
    </TeamPageLayout>
  );
}
