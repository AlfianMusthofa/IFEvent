import { CalendarCheck, LayoutDashboard, Users } from "lucide-react";
import DashboardLayout, { type MenuItem } from "./DashboardLayout";

const menu: MenuItem[] = [
  {
    name: "Dashboard",
    path: "/organizer",
    icon: <LayoutDashboard width={19} />,
  },
  {
    name: "Events",
    path: "/organizer/events",
    icon: <CalendarCheck width={19} />,
  },
  { name: "Mentors", path: "/organizer/mentors", icon: <Users width={19} /> },
];

const OrganizerLayout = () => (
  <DashboardLayout menu={menu} rootPath="/organizer" />
);

export default OrganizerLayout;
