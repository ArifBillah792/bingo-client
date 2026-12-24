import { LayoutDashboard, MapPin, Recycle, Shapes, Users } from "lucide-react";

// Sidebar links of each role. Add a link here when its page is built.
export const dashboardLinks = {
  customer: [{ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard }],
  operator: [{ href: "/operator/dashboard", label: "Dashboard", icon: LayoutDashboard }],
  admin: [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/categories", label: "Waste categories", icon: Shapes },
    { href: "/admin/operators", label: "Operators", icon: Users },
    { href: "/admin/areas", label: "Service areas", icon: MapPin },
    { href: "/admin/recycling-centers", label: "Recycling centers", icon: Recycle },
  ],
};
