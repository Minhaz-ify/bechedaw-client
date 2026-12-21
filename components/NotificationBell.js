"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiBell } from "react-icons/fi";
import { api } from "@/lib/api";

export default function NotificationBell() {
  const [data, setData] = useState({ items: [], unread: 0 });
  const load = () => api("/notifications").then(setData).catch(() => {});
  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, []);
  const readAll = async () => {
    await api("/notifications/read-all", { method: "PATCH" }).catch(() => {});
    load();
  };
  return (
    <div className="dropdown dropdown-end">
      <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Notifications" onClick={load}>
        <div className="indicator">
          <FiBell className="size-5" />
          {data.unread > 0 && <span className="badge badge-xs badge-error indicator-item">{data.unread}</span>}
        </div>
      </button>
      <div tabIndex={0} className="dropdown-content z-50 mt-2 w-80 max-w-[90vw] bg-base-100 rounded-box shadow-xl border border-base-300">
        <div className="flex items-center justify-between p-3 border-b border-base-300">
          <b>Notifications</b>
          <button className="text-xs text-primary font-semibold" onClick={readAll}>Mark all read</button>
        </div>
        <ul className="max-h-80 overflow-y-auto">
          {data.items.length === 0 && <li className="p-6 text-center text-sm text-base-content/60">You're all caught up</li>}
          {data.items.map((n) => (
            <li key={n._id}>
              <Link
                href={n.link || "#"}
                onClick={() => api(`/notifications/${n._id}/read`, { method: "PATCH" }).then(load).catch(() => {})}
                className={`block px-4 py-3 border-b border-base-200 hover:bg-base-200 ${n.isRead ? "" : "bg-primary/5"}`}
              >
                <p className="text-sm font-semibold">{n.title}</p>
                <p className="text-xs text-base-content/60">{n.message}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
