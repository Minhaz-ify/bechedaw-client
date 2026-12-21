"use client";
import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/ui";

// Role-agnostic order link used in notifications: forwards to the right dashboard.
export default function OrderRedirect({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  useEffect(() => {
    if (isPending) return;
    const role = data?.user?.role;
    if (!role) return router.replace("/login");
    router.replace(role === "admin" ? `/dashboard/admin/orders/${id}` : role === "seller" ? `/dashboard/seller/purchases/${id}` : `/dashboard/user/orders/${id}`);
  }, [isPending, data, id, router]);
  return <Spinner />;
}
