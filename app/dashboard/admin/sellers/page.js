"use client";
import Link from "next/link";
import { useState } from "react";
import { useApi } from "@/lib/hooks";
import { fdate } from "@/lib/format";
import { confirm } from "@/components/OrderViews";
import { doAction, patch, useFilters, Toolbar, Pager } from "@/components/AdminTools";
import { DataTable, Empty, ErrorBox, PageTitle, StatusBadge, TableSkeleton } from "@/components/ui";

function Applications() {
  const { data, loading, error, reload } = useApi("/seller-applications/admin/all?status=pending");
  if (loading) return <TableSkeleton />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <DataTable rows={data} empty={<Empty title="No pending applications" />} columns={[
      { h: "Applicant", c: (a) => <div className="leading-tight min-w-40"><p className="font-semibold">{a.user?.name}</p><p className="text-xs text-base-content/60">{a.user?.email}</p></div> },
      { h: "Business", c: (a) => <div className="max-w-xs"><p className="font-semibold">{a.businessName}</p><p className="text-xs text-base-content/60 line-clamp-2">{a.businessDescription}</p></div> },
      { h: "Document", c: (a) => a.nidOrDocument ? <a href={a.nidOrDocument} target="_blank" className="link link-primary text-sm">View</a> : "-" },
      { h: "Applied", c: (a) => fdate(a.createdAt) },
      { h: "Decision", c: (a) => (
        <div className="flex gap-2">
          <button className="btn btn-xs btn-success" onClick={() => doAction(() => patch(`/seller-applications/admin/${a._id}`, { action: "approve" }), reload)}>Approve</button>
          <button className="btn btn-xs btn-error btn-outline" onClick={async () => (await confirm("Reject application?", a.businessName, "Reject")) && doAction(() => patch(`/seller-applications/admin/${a._id}`, { action: "reject" }), reload)}>Reject</button>
        </div>) },
    ]} />
  );
}

function Accounts() {
  const { f, setF, page, setPage, qs } = useFilters({ status: "" });
  const { data, loading, error, reload } = useApi(`/users/admin?role=seller&${qs}&page=${page}`);
  return (
    <>
      <Toolbar f={f} setF={setF} placeholder="Search seller">
        <select className="select select-sm" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>
          <option value="">All statuses</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option>
        </select>
      </Toolbar>
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <>
          <DataTable rows={data.items} columns={[
            { h: "Seller", c: (u) => <div className="leading-tight min-w-44"><p className="font-semibold">{u.name}</p><p className="text-xs text-base-content/60">{u.email}</p></div> },
            { h: "Business", c: (u) => u.businessName || "-" },
            { h: "Status", c: (u) => <div className="flex gap-1"><StatusBadge value={u.sellerStatus} />{u.isBanned && <span className="badge badge-error">Banned</span>}</div> },
            { h: "Joined", c: (u) => fdate(u.createdAt) },
            { h: "Actions", c: (u) => (
              <div className="flex gap-2 flex-wrap">
                <Link href={`/dashboard/admin/users/${u._id}`} className="btn btn-xs btn-outline">Listings & sales</Link>
                {u.sellerStatus !== "approved" && <button className="btn btn-xs btn-success" onClick={() => doAction(() => patch(`/users/admin/${u._id}/seller-status`, { status: "approved" }), reload)}>Approve</button>}
                {u.sellerStatus === "pending" && <button className="btn btn-xs btn-error btn-outline" onClick={() => doAction(() => patch(`/users/admin/${u._id}/seller-status`, { status: "rejected" }), reload)}>Reject</button>}
                {u.sellerStatus === "approved" && <button className="btn btn-xs btn-warning" onClick={async () => (await confirm("Suspend seller?", "They will lose access to seller tools.", "Suspend")) && doAction(() => patch(`/users/admin/${u._id}/seller-status`, { status: "rejected" }), reload)}>Suspend</button>}
                <button className="btn btn-xs btn-error btn-outline" onClick={async () => (await confirm(u.isBanned ? "Unban seller?" : "Ban seller?", u.name)) && doAction(() => patch(`/users/admin/${u._id}/ban`, { ban: !u.isBanned }), reload)}>{u.isBanned ? "Unban" : "Ban"}</button>
              </div>) },
          ]} />
          <Pager data={data} setPage={setPage} />
        </>
      )}
    </>
  );
}

export default function Sellers() {
  const [tab, setTab] = useState("applications");
  return (
    <>
      <PageTitle title="Manage Sellers" sub="Review applications and manage seller accounts" />
      <div role="tablist" className="tabs tabs-boxed bg-base-100 w-fit mb-5">
        <button role="tab" className={`tab ${tab === "applications" ? "tab-active" : ""}`} onClick={() => setTab("applications")}>Pending applications</button>
        <button role="tab" className={`tab ${tab === "accounts" ? "tab-active" : ""}`} onClick={() => setTab("accounts")}>Seller accounts</button>
      </div>
      {tab === "applications" ? <Applications /> : <Accounts />}
    </>
  );
}
