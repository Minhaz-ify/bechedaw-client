"use client";
import Link from "next/link";
import { useApi } from "@/lib/hooks";
import { money, fdate } from "@/lib/format";
import { useFilters, Toolbar, Pager } from "@/components/AdminTools";
import { DataTable, ErrorBox, PageTitle, StatusBadge, TableSkeleton } from "@/components/ui";

export default function AdminOrders() {
  const { f, setF, page, setPage, qs } = useFilters({ status: "", paymentStatus: "", from: "", to: "" });
  const { data, loading, error, reload } = useApi(`/orders/admin/all?${qs}&page=${page}`);
  return (
    <>
      <PageTitle title="Manage Orders" sub="Search by order ID, buyer, seller or listing" />
      <Toolbar f={f} setF={setF} placeholder="Order ID or user">
        <select className="select select-sm" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}><option value="">Any status</option>{["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"].map((s) => <option key={s}>{s}</option>)}</select>
        <select className="select select-sm" value={f.paymentStatus} onChange={(e) => setF({ ...f, paymentStatus: e.target.value })}><option value="">Any payment</option>{["unpaid", "paid", "failed", "refunded"].map((s) => <option key={s}>{s}</option>)}</select>
        <input type="date" className="input input-sm" value={f.from} onChange={(e) => setF({ ...f, from: e.target.value })} aria-label="From date" />
        <input type="date" className="input input-sm" value={f.to} onChange={(e) => setF({ ...f, to: e.target.value })} aria-label="To date" />
      </Toolbar>
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <>
          <DataTable rows={data.items} columns={[
            { h: "Order", c: (o) => <span className="font-mono text-xs">#{String(o._id).slice(-8)}</span> },
            { h: "Listing", c: (o) => <span className="line-clamp-1 min-w-36">{o.listing?.title}</span> },
            { h: "Buyer", c: (o) => o.buyer?.name },
            { h: "Seller", c: (o) => o.seller?.name },
            { h: "Amount", c: (o) => <b>{money(o.amount)}</b> },
            { h: "Payment", c: (o) => <StatusBadge value={o.paymentStatus} /> },
            { h: "Status", c: (o) => <div className="flex gap-1"><StatusBadge value={o.status} />{o.refundRequested && o.paymentStatus === "paid" && <span className="badge badge-warning">Refund req.</span>}</div> },
            { h: "Date", c: (o) => fdate(o.createdAt) },
            { h: "", c: (o) => <Link href={`/dashboard/admin/orders/${o._id}`} className="btn btn-xs btn-outline">View</Link> },
          ]} />
          <Pager data={data} setPage={setPage} />
        </>
      )}
    </>
  );
}
