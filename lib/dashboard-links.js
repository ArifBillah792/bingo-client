import {
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  MapPin,
  Recycle,
  Shapes,
  Truck,
  UserRound,
  Users,
} from "lucide-react";

// Sidebar links of each role. Add a link here when its page is built.
export const dashboardLinks = {
  customer: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/request-pickup", label: "Request pickup", icon: Truck },
    { href: "/dashboard/requests", label: "My requests", icon: ClipboardList },
    { href: "/dashboard/payments", label: "Payments", icon: CreditCard },
    { href: "/dashboard/profile", label: "Profile", icon: UserRound },
  ],
  operator: [
    { href: "/operator/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/operator/requests", label: "Assigned requests", icon: ClipboardList },
    { href: "/operator/recycling", label: "Recycling", icon: Recycle },
    { href: "/operator/profile", label: "Profile", icon: UserRound },
  ],
  admin: [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/requests", label: "Collection requests", icon: ClipboardList },
    { href: "/admin/categories", label: "Waste categories", icon: Shapes },
    { href: "/admin/operators", label: "Operators", icon: Users },
    { href: "/admin/areas", label: "Service areas", icon: MapPin },
    { href: "/admin/recycling-centers", label: "Recycling centers", icon: Recycle },
    { href: "/admin/profile", label: "Profile", icon: UserRound },
  ],
};
