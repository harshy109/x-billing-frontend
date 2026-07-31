import {
  LayoutDashboard,
  Building2,
  Settings,
  ReceiptText,
  CreditCard,
  History,
} from "lucide-react";

export const navigationItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Vendors",
    path: "/vendors",
    icon: Building2,
  },
  {
    label: "Billing Config",
    path: "/billing-config",
    icon: CreditCard,
  },
  {
    label: "Audit Logs",
    path: "/audit",
    icon: History,
  },
];
