import RegistrationsTable from "./RegistrationsTable";

const LaaMembersTab = () => {
  return (
    <RegistrationsTable
      title="LAA Members Registrations"
      subtitle="Lucknow Architects Association members"
      emptyMessage="No LAA member registrations found."
      fixedFilters={{ membership_type: "laa_members" }}
    />
  );
};

export default LaaMembersTab;
