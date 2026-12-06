import {
  CalendarCheck,
  Folder,
  LayoutDashboard,
  MessagesSquare,
  Newspaper,
  Users,
} from "lucide-react";
import DashboardLayout from "./DashboardLayout";

const menu = [
  { name: "Dashboard", path: "/admin", icon: <LayoutDashboard width={19} /> },
  {
    name: "Events",
    path: "/admin/events",
    icon: <CalendarCheck width={19} />,
  },
  { name: "Users", path: "/admin/users", icon: <Users width={19} /> },
  {
    name: "Categories",
    path: "/admin/categories",
    icon: <Folder width={19} />,
  },
  { name: "Mentors", path: "/admin/mentors", icon: <Users width={19} /> },
  {
    name: "Articles",
    path: "/admin/article",
    icon: <Newspaper width={19} />,
  },
  {
    name: "Comments",
    path: "/admin/comments",
    icon: <MessagesSquare width={19} />,
  },
];

const AdminLayout = () => <DashboardLayout menu={menu} rootPath="/admin" />;

export default AdminLayout;
