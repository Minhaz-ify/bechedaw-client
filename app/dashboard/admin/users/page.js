"use client";
import Link from "next/link";
import { useApi } from "@/lib/hooks";
import { fdate } from "@/lib/format";
import { confirm } from "@/components/OrderViews";
import { doAction, patch, useFilters, Toolbar, Pager } from "@/components/AdminTools";
import { DataTable, ErrorBox, PageTitle, StatusBadge, TableSkeleton } from "@/components/ui";

export default function Users() {
  const { f, setF, page, setPage, qs } = useFilters();
  const { data, loading, error, reload } = useApi(`/users/admin?role=user&${qs}&page=${page}`);
  return (
    <>
      <PageTitle title="Manage Users" sub="Buyer accounts" />
      <Toolbar f={f} setF={setF} placeholder="Search name or email" />
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <>
          <DataTable rows={data.items} columns={[
            { h: "User", c: (u) => <div className="flex items-center gap-3 min-w-48"><img src={u.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}`} className="size-9 rounded-full" alt="" /><div className="leading-tight"><p className="font-semibold">{u.name}</p><p className="text-xs text-base-content/60">{u.email}</p></div></div> },
            { h: "Status", c: (u) => u.isBanned ? <span className="badge badge-error badge-soft">Banned</span> : <StatusBadge value={u.sellerStatus === "rejected" ? "rejected" : "active"} /> },
            { h: "Joined", c: (u) => fdate(u.createdAt) },
            { h: "Actions", c: (u) => (
              <div className="flex gap-2">
                <Link href={`/dashboard/admin/users/${u._id}`} className="btn btn-xs btn-outline">Details</Link>
                <button className={`btn btn-xs ${u.isBanned ? "btn-success" : "btn-error"} btn-outline`} onClick={async () => (await confirm(u.isBanned ? "Unban user?" : "Ban user?", u.name)) && doAction(() => patch(`/users/admin/${u._id}/ban`, { ban: !u.isBanned }), reload)}>{u.isBanned ? "Unban" : "Ban"}</button>
                <button className="btn btn-xs btn-primary" onClick={async () => (await confirm("Promote to seller?", `${u.name} will be able to list products.`)) && doAction(() => patch(`/users/admin/${u._id}/promote`), reload)}>Make seller</button>
              </div>) },
          ]} />
          <Pager data={data} setPage={setPage} />
        </>
      )}
    </>
  );
}
