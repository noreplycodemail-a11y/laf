import RegistrationsTable from "./RegistrationsTable";

const StudentsTab = () => {
  return (
    <RegistrationsTable
      title="Students Registrations"
      subtitle="Architecture students and young professionals"
      emptyMessage="No student registrations found."
      fixedFilters={{ membership_type: "students" }}
    />
  );
};

export default StudentsTab;
