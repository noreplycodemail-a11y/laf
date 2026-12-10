import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ClipboardList,
  Users,
  Building2,
  UserPlus,
  GraduationCap,
} from "lucide-react";
import AllRegistrationsTab from "../components/registrations/AllRegistrationsTab";
import LaaMembersTab from "../components/registrations/LaaMembersTab";
import SupportingTab from "../components/registrations/SupportingTab";
import OtherArchitectsTab from "../components/registrations/OtherArchitectsTab";
import StudentsTab from "../components/registrations/StudentsTab";

const TABS = [
  { key: "all", label: "All", icon: ClipboardList },
  { key: "laa_members", label: "LAA Members", icon: Users },
  { key: "supporting_organisation", label: "Supporting", icon: Building2 },
  { key: "other_architects", label: "Other", icon: UserPlus },
  { key: "students", label: "Students", icon: GraduationCap },
];

const Registrations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get("tab");
  const validTab = TABS.some((t) => t.key === initialTab) ? initialTab : "all";
  const [activeTab, setActiveTab] = useState(validTab);

  useEffect(() => {
    const paramTab = searchParams.get("tab");
    if (paramTab && TABS.some((t) => t.key === paramTab)) {
      setActiveTab(paramTab);
    } else if (!paramTab) {
      setActiveTab("all");
    }
  }, [searchParams]);

  const handleTabChange = (key) => {
    setActiveTab(key);
    if (key === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ tab: key });
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Registrations</h1>
        <p className="text-sm text-neutral-500 mt-1">
          View and filter all festival registrations by category
        </p>
      </div>

      {/* Category Tabs */}
      <div className="border-b border-neutral-200">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleTabChange(tab.key)}
                className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "border-red-600 text-red-600 bg-red-50/40"
                    : "border-transparent text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Content */}
      <div>
        {activeTab === "all" && <AllRegistrationsTab />}
        {activeTab === "laa_members" && <LaaMembersTab />}
        {activeTab === "supporting_organisation" && <SupportingTab />}
        {activeTab === "other_architects" && <OtherArchitectsTab />}
        {activeTab === "students" && <StudentsTab />}
      </div>
    </div>
  );
};

export default Registrations;
