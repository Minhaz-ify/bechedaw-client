"use client";
import { use } from "react";
import { useApi } from "@/lib/hooks";
import { money, fdate } from "@/lib/format";
import { DataTable, ErrorBox, PageTitle, Spinner, StatusBadge } from "@/components/ui";

export default function UserDetails({ params }) {
  const { id } = use(params);
  const { data, loading, error } = useApi(`/users/admin/${id}`);
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} />;
  const { user: u, orders, listings, sales } = data;
  const orderCols = [{ h: "Listing", c: (o) => o.listing?.title }, { h: "Amount", c: (o) => money(o.amount) }, { h: "Payment", c: (o) => <StatusBadge value={o.paymentStatus} /> }, { h: "Status", c: (o) => <StatusBadge value={o.status} /> }, { h: "Date", c: (o) => fdate(o.createdAt) }];
  return (
    <div className="space-y-6">
      <PageTitle title={u.name} sub={`${u.email} · ${u.role}${u.sellerStatus ? ` (${u.sellerStatus})` : ""}${u.isBanned ? " · BANNED" : ""}`} />
      <div className="bg-base-100 border border-base-300 rounded-box p-5 text-sm grid sm:grid-cols-2 gap-2">
        <p><b>Phone:</b> {u.phone || "-"}</p><p><b>Address:</b> {u.address || "-"}</p>
        <p><b>Business:</b> {u.businessName || "-"}</p><p><b>Joined:</b> {fdate(u.createdAt)}</p>
      </div>
      <div><h3 className="font-bold mb-3">Orders placed</h3><DataTable rows={orders} columns={orderCols} /></div>
      {u.role === "seller" && <>
        <div><h3 className="font-bold mb-3">Listings</h3><DataTable rows={listings} columns={[{ h: "Title", c: (l) => l.title }, { h: "Price", c: (l) => money(l.price) }, { h: "Status", c: (l) => <StatusBadge value={l.status} /> }, { h: "Views", c: (l) => l.views }]} /></div>
        <div><h3 className="font-bold mb-3">Sales</h3><DataTable rows={sales} columns={orderCols} /></div>
      </>}
    </div>
  );
}
