import {
  Award,
  UserCheck,
  Users,
  Compass,
  UsersRound,
} from "lucide-react";

/**
 * Navigation submenu items for LAA Committee in the exact specified order.
 */
export const LAA_COMMITTEE_NAV_ITEMS = [
  { name: "Mentors and Patrons", href: "/committees/mentors-and-patrons", icon: Award },
  { name: "Office Bearers", href: "/committees/office-bearers", icon: UserCheck },
  { name: "Executive Committee", href: "/committees/executive-committee", icon: Users },
  { name: "Intellect Council", href: "/committees/intellect-council", icon: Compass },
  { name: "LAA Community", href: "/committees/laa-community", icon: UsersRound },
];
