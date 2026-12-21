"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/format";
import { Spinner } from "@/components/ui";

export default function DashboardRedirect() {
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  useEffect(() => {
    if (isPending) return;
    router.replace(data?.user ? dashboardPath(data.user.role) : "/login");
  }, [isPending, data, router]);
  return <Spinner className="min-h-screen items-center" />;
}
