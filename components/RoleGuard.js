"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "./ui";

// Waits for the session to load (so a refresh never bounces a logged-in user), then enforces role access.
export default function RoleGuard({ roles, children }) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const user = session?.user;
  const allowed = user && !user.isBanned && roles.includes(user.role);

  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace("/login");
    else if (!allowed) router.replace("/unauthorized");
  }, [isPending, user, allowed, router]);

  if (isPending || !allowed) return <Spinner className="min-h-screen items-center" />;
  return children;
}
