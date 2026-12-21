"use client";
import Link from "next/link";
import { useApi } from "@/lib/hooks";
import { money, fdate } from "@/lib/format";
import { api } from "@/lib/api";
import { confirm } from "@/components/OrderViews";
import { doAction, patch, useFilters, Toolbar, Pager } from "@/components/AdminTools";
import { DataTable, ErrorBox, PageTitle, StatusBadge, TableSkeleton } from "@/components/ui";
import Swal from "sweetalert2";

export default function AdminListings() {
  const { f, setF, page, setPage, qs } = useFilters({ status: "", sort: "newest" });
  const { data, loading, error, reload } = useApi(`/listings/admin/all?${qs}&page=${page}`);
  const reject = async (l) => {
    const { isConfirmed, value } = await Swal.fire({ title: "Reject listing", input: "text", inputPlaceholder: "Reason (optional)", showCancelButton: true, confirmButtonColor: "#d64545" });
    if (isConfirmed) doAction(() => patch(`/listings/admin/${l._id}/status`, { status: "rejected", reason: value }), reload);
  };
  return (
    <>
      <PageTitle title="Manage Listings" />
      <Toolbar f={f} setF={setF} placeholder="Search by title">
        <select className="select select-sm" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>
          <option value="">All statuses</option>{["pending", "approved", "rejected", "sold"].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select className="select select-sm" value={f.sort} onChange={(e) => setF({ ...f, sort: e.target.value })}>
          <option value="newest">Newest</option><option value="oldest">Oldest</option><option value="price-asc">Price ↑</option><option value="price-desc">Price ↓</option><option value="popular">Most viewed</option>
        </select>
      </Toolbar>
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <>
          <DataTable rows={data.items} columns={[
            { h: "Listing", c: (l) => <div className="flex items-center gap-3 min-w-56"><img src={l.images?.[0]} alt="" className="size-11 rounded-lg object-cover" /><div className="leading-tight"><Link href={`/listings/${l._id}`} className="font-semibold link link-hover line-clamp-1">{l.title}</Link><p className="text-xs text-base-content/60">{l.categoryName} · {l.seller?.name}</p></div></div> },
            { h: "Price", c: (l) => <b>{money(l.price)}</b> },
            { h: "Status", c: (l) => <div className="flex gap-1"><StatusBadge value={l.status} />{l.isFeatured && <span className="badge badge-accent badge-soft">Featured</span>}</div> },
            { h: "Views", c: (l) => l.views },
            { h: "Created", c: (l) => fdate(l.createdAt) },
            { h: "Actions", c: (l) => (
              <div className="flex gap-1 flex-wrap">
                {l.status !== "approved" && l.status !== "sold" && <button className="btn btn-xs btn-success" onClick={() => doAction(() => patch(`/listings/admin/${l._id}/status`, { status: "approved" }), reload)}>Approve</button>}
                {l.status === "pending" && <button className="btn btn-xs btn-error btn-outline" onClick={() => reject(l)}>Reject</button>}
                <button className="btn btn-xs btn-outline" onClick={() => doAction(() => patch(`/listings/admin/${l._id}/feature`, { isFeatured: !l.isFeatured }), reload)}>{l.isFeatured ? "Unfeature" : "Feature"}</button>
                <button className="btn btn-xs btn-error btn-outline" onClick={async () => (await confirm("Remove listing?", l.title, "Remove")) && doAction(() => api(`/listings/admin/${l._id}`, { method: "DELETE" }), reload)}>Remove</button>
              </div>) },
          ]} />
          <Pager data={data} setPage={setPage} />
        </>
      )}
    </>
  );
}
