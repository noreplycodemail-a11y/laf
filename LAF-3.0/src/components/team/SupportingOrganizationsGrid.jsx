import { SupportingOrganizationsCards } from "../HomeComponents/SupportingOrganizationsSection";

/**
 * Responsive grid displaying supporting organizations using the exact
 * homepage Supporting Organizations card and grid design.
 */
export default function SupportingOrganizationsGrid({ organizations }) {
  if (!organizations || organizations.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E7E2DA] py-12 px-6 text-center">
        <p className="font-serif text-lg text-neutral-600">
          Supporting organization data is currently unavailable.
        </p>
      </div>
    );
  }

  return <SupportingOrganizationsCards items={organizations} />;
}
