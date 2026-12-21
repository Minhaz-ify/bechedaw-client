"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { useApi } from "@/lib/hooks";
import { api } from "@/lib/api";
import { money, fdate } from "@/lib/format";
import { confirm } from "@/components/OrderViews";
import { DataTable, Empty, ErrorBox, PageTitle, StatusBadge, TableSkeleton } from "@/components/ui";

export default function MyListings() {
  const { data, loading, error, reload } = useApi("/listings/mine");
  const remove = async (l) => {
    if (!(await confirm("Delete this listing?", "If it has order history, it will be hidden but records are kept.", "Delete"))) return;
    try { toast.success((await api(`/listings/${l._id}`, { method: "DELETE" })).message); reload(); } catch (e) { toast.error(e.message); }
  };
  return (
    <>
      <PageTitle title="My Listings" action={<Link href="/dashboard/seller/listings/create" className="btn btn-primary btn-sm">+ New listing</Link>} />
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <DataTable rows={data} empty={<Empty title="No listings yet" sub="Create your first listing — it will go live after admin approval." href="/dashboard/seller/listings/create" cta="Create listing" />}
          columns={[
            { h: "Listing", c: (l) => <div className="flex items-center gap-3 min-w-52"><img src={l.images?.[0]} alt="" className="size-11 rounded-lg object-cover" /><span className="font-semibold line-clamp-1">{l.title}</span></div> },
            { h: "Price", c: (l) => <b>{money(l.price)}</b> },
            { h: "Status", c: (l) => <StatusBadge value={l.status} /> },
            { h: "Views", c: (l) => l.views },
            { h: "Created", c: (l) => fdate(l.createdAt) },
            { h: "Actions", c: (l) => <div className="flex gap-2"><Link href={`/dashboard/seller/listings/${l._id}/edit`} className={`btn btn-xs btn-outline ${l.status === "sold" ? "btn-disabled" : ""}`}>Edit</Link><button className="btn btn-xs btn-outline btn-error" onClick={() => remove(l)}>Delete</button></div> },
          ]} />
      )}
    </>
  );
}
