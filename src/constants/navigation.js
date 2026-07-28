import {
  LayoutDashboard,
  Building2,
  Settings,
  ReceiptText,
  CreditCard,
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
    label: "Billing",
    path: "/billing",
    icon: CreditCard,
  },
  {
    label: "Billing Config",
    path: "/billing-config",
    icon: Settings,
  },
  {
    label: "Billing Jobs",
    path: "/billing-jobs",
    icon: ReceiptText,
  },
];