"use client";
import { FiGrid, FiShoppingBag, FiHeart, FiStar, FiCreditCard, FiBriefcase, FiUser } from "react-icons/fi";
import RoleGuard from "@/components/RoleGuard";
import DashboardShell from "@/components/DashboardShell";

const nav = [
  { href: "/dashboard/user", label: "Overview", icon: FiGrid },
  { href: "/dashboard/user/orders", label: "My Orders", icon: FiShoppingBag },
  { href: "/dashboard/user/wishlist", label: "Wishlist", icon: FiHeart },
  { href: "/dashboard/user/reviews", label: "My Reviews", icon: FiStar },
  { href: "/dashboard/user/payments", label: "Payments", icon: FiCreditCard },
  { href: "/dashboard/user/become-seller", label: "Become a Seller", icon: FiBriefcase },
  { href: "/dashboard/user/profile", label: "Profile", icon: FiUser },
];

export default function UserLayout({ children }) {
  return <RoleGuard roles={["user"]}><DashboardShell nav={nav} base="/dashboard/user">{children}</DashboardShell></RoleGuard>;
}
