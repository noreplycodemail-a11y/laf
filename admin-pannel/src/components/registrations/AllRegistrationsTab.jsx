import RegistrationsTable from "./RegistrationsTable";

const AllRegistrationsTab = () => {
  return (
    <RegistrationsTable
      title="All Registrations"
      subtitle="All confirmed free and paid registrations across every category"
      emptyMessage="No registrations found."
      showMembershipFilter
      showSubTypeFilter
    />
  );
};

export default AllRegistrationsTab;
