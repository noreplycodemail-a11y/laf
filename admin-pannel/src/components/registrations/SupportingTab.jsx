import RegistrationsTable from "./RegistrationsTable";

const SupportingTab = () => {
  return (
    <RegistrationsTable
      title="Supporting Organisations"
      subtitle="Non-LAA registrations under Supporting Organisations"
      emptyMessage="No Supporting Organisation registrations found."
      fixedFilters={{
        membership_type: "non_laa_members",
        non_laa_sub_type: "supporting_organisation",
      }}
    />
  );
};

export default SupportingTab;
