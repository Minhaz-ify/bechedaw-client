"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiGrid, FiPackage, FiPlusSquare, FiDollarSign, FiShoppingBag, FiCreditCard, FiUser, FiClock } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import RoleGuard from "@/components/RoleGuard";
import DashboardShell from "@/components/DashboardShell";

const nav = [
  { href: "/dashboard/seller", label: "Overview", icon: FiGrid },
  { href: "/dashboard/seller/listings", label: "My Listings", icon: FiPackage },
  { href: "/dashboard/seller/listings/create", label: "Create Listing", icon: FiPlusSquare },
  { href: "/dashboard/seller/sales", label: "My Sales", icon: FiDollarSign },
  { href: "/dashboard/seller/purchases", label: "My Purchases", icon: FiShoppingBag },
  { href: "/dashboard/seller/payments", label: "Payments", icon: FiCreditCard },
  { href: "/dashboard/seller/profile", label: "Profile", icon: FiUser },
];

function Gate({ children }) {
  const { data } = authClient.useSession();
  const router = useRouter();
  const status = data?.user?.sellerStatus;
  if (status !== "approved")
    return (
      <div className="min-h-screen grid place-items-center bg-base-200 p-4">
        <div className="max-w-md w-full bg-base-100 border border-base-300 rounded-box p-8 text-center">
          <FiClock className="size-14 text-warning mx-auto" />
          <h1 className="text-2xl font-extrabold mt-4">{status === "rejected" ? "Seller application rejected" : "Seller approval pending"}</h1>
          <p className="text-base-content/60 mt-2">{status === "rejected" ? "An administrator rejected your seller account. You can still shop as a buyer." : "Your account is waiting for admin approval. You can browse and buy meanwhile — listing tools unlock once you are approved."}</p>
          <div className="flex gap-3 justify-center mt-6">
            <Link href="/listings" className="btn btn-primary">Browse listings</Link>
            <button className="btn btn-outline" onClick={() => router.refresh() || window.location.reload()}>Check status</button>
          </div>
        </div>
      </div>
    );
  return <DashboardShell nav={nav} base="/dashboard/seller">{children}</DashboardShell>;
}

export default function SellerLayout({ children }) {
  return <RoleGuard roles={["seller"]}><Gate>{children}</Gate></RoleGuard>;
}
