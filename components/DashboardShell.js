"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiMenu, FiLogOut, FiHome } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { Logo } from "./ui";
import NotificationBell from "./NotificationBell";

export default function DashboardShell({ nav, base, children }) {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const pathname = usePathname();
  const router = useRouter();
  const logout = async () => {
    await authClient.signOut();
    clearToken();
    toast.success("Logged out");
    router.push("/");
  };
  const isActive = (href) => (href === base ? pathname === base : pathname.startsWith(href));

  return (
    <div className="drawer lg:drawer-open min-h-screen">
      <input id="dash-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col bg-base-200 min-w-0">
        <header className="sticky top-0 z-30 bg-base-100 border-b border-base-300 h-16 flex items-center gap-3 px-4">
          <label htmlFor="dash-drawer" className="btn btn-ghost btn-square lg:hidden" aria-label="Open sidebar"><FiMenu className="size-5" /></label>
          <span className="font-bold text-secondary capitalize hidden sm:block">{user?.role} dashboard</span>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/" className="btn btn-ghost btn-sm"><FiHome /> Marketplace</Link>
            <NotificationBell />
            <div className="flex items-center gap-2 pl-2 border-l border-base-300">
              <div className="avatar"><div className="size-9 rounded-full">
                <img src={user?.image || `https://ui-avatars.com/api/?background=0b7a6b&color=fff&name=${encodeURIComponent(user?.name || "U")}`} alt="" />
              </div></div>
              <div className="hidden md:block leading-tight">
                <p className="text-sm font-bold">{user?.name}</p>
                <p className="text-xs text-base-content/60">{user?.email}</p>
              </div>
            </div>
          </div>
        </header>
        <main className="p-4 md:p-6 flex-1 w-full">{children}</main>
      </div>
      <div className="drawer-side z-40">
        <label htmlFor="dash-drawer" className="drawer-overlay" aria-label="Close sidebar" />
        <aside className="w-64 min-h-full bg-secondary text-neutral-content flex flex-col">
          <div className="h-16 flex items-center px-5 border-b border-white/10"><Link href="/"><Logo light /></Link></div>
          <ul className="menu p-3 gap-1 flex-1">
            {nav.map(({ href, label, icon: I }) => (
              <li key={href}>
                <Link href={href} onClick={() => (document.getElementById("dash-drawer").checked = false)} className={isActive(href) ? "bg-primary text-primary-content font-semibold" : "hover:bg-white/10"}>
                  <I className="size-4" /> {label}
                </Link>
              </li>
            ))}
          </ul>
          <button onClick={logout} className="m-3 btn btn-ghost justify-start text-error"><FiLogOut /> Logout</button>
        </aside>
      </div>
    </div>
  );
}
