"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiMenu, FiX, FiSearch } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { dashboardPath, ordersPath } from "@/lib/format";
import { Logo } from "./ui";
import NotificationBell from "./NotificationBell";

const links = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const search = (e) => {
    e.preventDefault();
    router.push(`/listings?search=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  };
  const logout = async () => {
    await authClient.signOut();
    clearToken();
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  };
  const active = (h) => (h === "/" ? pathname === "/" : pathname.startsWith(h));

  return (
    <header className="sticky top-0 z-40 bg-base-100/95 backdrop-blur border-b border-base-300">
      <div className="container-x flex items-center gap-4 h-16">
        <button className="lg:hidden btn btn-ghost btn-square" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
        </button>
        <Link href="/"><Logo /></Link>
        <nav className="hidden lg:flex items-center gap-1 ml-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`px-3 py-2 rounded-lg text-sm font-semibold hover:bg-base-200 ${active(l.href) ? "text-primary bg-primary/10" : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <form onSubmit={search} className="hidden md:flex ml-auto join w-full max-w-xs">
          <input value={q} onChange={(e) => setQ(e.target.value)} className="input input-sm join-item w-full" placeholder="Search products…" />
          <button className="btn btn-sm btn-primary join-item" aria-label="Search"><FiSearch /></button>
        </form>
        <div className="ml-auto md:ml-0 flex items-center gap-2">
          {isPending ? (
            <div className="skeleton size-9 rounded-full" />
          ) : user ? (
            <>
              <NotificationBell />
              <div className="dropdown dropdown-end">
                <button tabIndex={0} className="avatar">
                  <div className="size-9 rounded-full ring-2 ring-primary ring-offset-2">
                    <img src={user.image || `https://ui-avatars.com/api/?background=0b7a6b&color=fff&name=${encodeURIComponent(user.name)}`} alt={user.name} />
                  </div>
                </button>
                <ul tabIndex={0} className="dropdown-content menu z-50 mt-3 w-60 p-2 bg-base-100 rounded-box shadow-xl border border-base-300">
                  <li className="px-3 py-2 text-sm"><b className="block truncate">{user.name}</b><span className="text-xs text-base-content/60 capitalize">{user.role}</span></li>
                  <li><Link href={dashboardPath(user.role)}>Dashboard</Link></li>
                  {user.role === "seller" && user.sellerStatus === "approved" && <li><Link href="/dashboard/seller/listings">My Listings</Link></li>}
                  <li><Link href={ordersPath(user.role)}>My Orders</Link></li>
                  <li><Link href={`${dashboardPath(user.role)}${user.role === "admin" ? "" : "/profile"}`}>Profile Settings</Link></li>
                  <li><button onClick={logout} className="text-error">Logout</button></li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-base-300 bg-base-100 p-4 space-y-2">
          <form onSubmit={search} className="join w-full">
            <input value={q} onChange={(e) => setQ(e.target.value)} className="input join-item w-full" placeholder="Search products…" />
            <button className="btn btn-primary join-item" aria-label="Search"><FiSearch /></button>
          </form>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`block px-3 py-2 rounded-lg font-semibold ${active(l.href) ? "bg-primary/10 text-primary" : ""}`}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
