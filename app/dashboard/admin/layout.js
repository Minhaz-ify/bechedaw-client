"use client";
import { FiGrid, FiUsers, FiBriefcase, FiPackage, FiTag, FiShoppingBag, FiCreditCard, FiStar } from "react-icons/fi";
import RoleGuard from "@/components/RoleGuard";
import DashboardShell from "@/components/DashboardShell";

const nav = [
  { href: "/dashboard/admin", label: "Overview", icon: FiGrid },
  { href: "/dashboard/admin/users", label: "Users", icon: FiUsers },
  { href: "/dashboard/admin/sellers", label: "Sellers", icon: FiBriefcase },
  { href: "/dashboard/admin/listings", label: "Listings", icon: FiPackage },
  { href: "/dashboard/admin/categories", label: "Categories", icon: FiTag },
  { href: "/dashboard/admin/orders", label: "Orders", icon: FiShoppingBag },
  { href: "/dashboard/admin/transactions", label: "Transactions", icon: FiCreditCard },
  { href: "/dashboard/admin/reviews", label: "Reviews", icon: FiStar },
];

export default function AdminLayout({ children }) {
  return <RoleGuard roles={["admin"]}><DashboardShell nav={nav} base="/dashboard/admin">{children}</DashboardShell></RoleGuard>;
}
