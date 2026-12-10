import RegistrationsTable from "./RegistrationsTable";

const OtherArchitectsTab = () => {
  return (
    <RegistrationsTable
      title="Other Architects"
      subtitle="Non-LAA registrations under Other Architects"
      emptyMessage="No Other Architects registrations found."
      fixedFilters={{
        membership_type: "non_laa_members",
        non_laa_sub_type: "other_architects",
      }}
    />
  );
};

export default OtherArchitectsTab;
