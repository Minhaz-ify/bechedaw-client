"use client";
import Link from "next/link";
import { useState } from "react";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { FiDownload } from "react-icons/fi";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { money, fdate } from "@/lib/format";
import { DataTable, Empty, ErrorBox, PageTitle, Spinner, StatusBadge, TableSkeleton } from "./ui";

export const confirm = async (title, text, confirmText = "Yes, continue") =>
  (await Swal.fire({ title, text, icon: "warning", showCancelButton: true, confirmButtonText: confirmText, confirmButtonColor: "#0b7a6b" })).isConfirmed;

const run = async (fn, ok, reload) => {
  try {
    const r = await fn();
    toast.success(typeof ok === "string" ? ok : r?.message || "Done");
    reload?.();
  } catch (e) {
    toast.error(e.message);
  }
};

const thumb = (o) => (
  <div className="flex items-center gap-3 min-w-48">
    <img src={o.listing?.images?.[0]} alt="" className="size-11 rounded-lg object-cover bg-base-300" />
    <span className="font-semibold line-clamp-1">{o.listing?.title || "Removed listing"}</span>
  </div>
);

// Buyer's own orders (user "My Orders", seller "My Purchases")
export function MyOrders({ base }) {
  const { data, loading, error, reload } = useApi("/orders/mine");
  if (loading) return <TableSkeleton />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  const cols = [
    { h: "Order", c: (o) => <span className="font-mono text-xs">#{String(o._id).slice(-8)}</span> },
    { h: "Listing", c: thumb },
    { h: "Amount", c: (o) => <b>{money(o.amount)}</b> },
    { h: "Payment", c: (o) => <StatusBadge value={o.paymentStatus} /> },
    { h: "Status", c: (o) => <StatusBadge value={o.status} /> },
    { h: "Date", c: (o) => fdate(o.createdAt) },
    {
      h: "Actions",
      c: (o) => (
        <div className="flex gap-2">
          <Link href={`${base}/${o._id}`} className="btn btn-xs btn-outline">View</Link>
          {o.status === "shipped" && <button className="btn btn-xs btn-primary" onClick={async () => (await confirm("Mark as delivered?", "Confirm you received this item.")) && run(() => api(`/orders/${o._id}/status`, { method: "PATCH", body: { status: "delivered" } }), "Marked as delivered", reload)}>Received</button>}
        </div>
      ),
    },
  ];
  return <DataTable columns={cols} rows={data.items} empty={<Empty title="No orders yet" sub="When you buy something it will show up here." href="/listings" cta="Browse listings" />} />;
}

// Seller: orders received
export function SellerSales() {
  const { data, loading, error, reload } = useApi("/orders/sales");
  if (loading) return <TableSkeleton />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  const set = (o, status) => run(() => api(`/orders/${o._id}/status`, { method: "PATCH", body: { status } }), `Marked as ${status}`, reload);
  const cols = [
    { h: "Order", c: (o) => <span className="font-mono text-xs">#{String(o._id).slice(-8)}</span> },
    { h: "Listing", c: thumb },
    { h: "Buyer", c: (o) => <div className="leading-tight"><p className="font-semibold">{o.buyer?.name}</p><p className="text-xs text-base-content/60">{o.shippingAddress?.phone}</p></div> },
    { h: "Ship to", c: (o) => <span className="text-xs">{o.shippingAddress?.address}, {o.shippingAddress?.city}</span> },
    { h: "Amount", c: (o) => <b>{money(o.amount)}</b> },
    { h: "Payment", c: (o) => <StatusBadge value={o.paymentStatus} /> },
    { h: "Status", c: (o) => <StatusBadge value={o.status} /> },
    {
      h: "Actions",
      c: (o) => (
        <div className="flex gap-2">
          {o.status === "confirmed" && <button className="btn btn-xs btn-primary" onClick={() => set(o, "shipped")}>Mark shipped</button>}
          {o.status === "shipped" && <button className="btn btn-xs btn-success" onClick={() => set(o, "delivered")}>Mark delivered</button>}
        </div>
      ),
    },
  ];
  return <DataTable columns={cols} rows={data.items} empty={<Empty title="No sales yet" sub="Paid orders for your listings will appear here." />} />;
}

function downloadReceipt(o) {
  const html = `<html><body style="font-family:Arial;max-width:520px;margin:40px auto"><h2>Bechedaw.com — Payment Receipt</h2><hr/>
  <p><b>Order:</b> ${o._id}</p><p><b>Transaction:</b> ${o.payment?.transactionId || "-"}</p><p><b>Date:</b> ${fdate(o.createdAt)}</p>
  <p><b>Item:</b> ${o.listing?.title}</p><p><b>Buyer:</b> ${o.buyer?.name}</p><p><b>Seller:</b> ${o.seller?.name}</p>
  <p style="font-size:20px"><b>Amount paid:</b> ${money(o.amount)}</p><p><b>Status:</b> ${o.paymentStatus}</p></body></html>`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
  a.download = `receipt-${String(o._id).slice(-8)}.html`;
  a.click();
}

const STEPS = ["pending", "confirmed", "shipped", "delivered"];

// Order details — used by buyer (user & seller-as-buyer) and admin
export function OrderDetails({ id, role }) {
  const { data: o, loading, error, reload } = useApi(`/orders/${id}`);
  const [review, setReview] = useState({ rating: 5, comment: "" });
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} />;

  const stepIdx = STEPS.indexOf(o.status);
  const isBuyer = role !== "admin";
  const pay = async () => run(async () => { const { url } = await api("/payments/checkout", { method: "POST", body: { orderId: o._id } }); window.location.href = url; }, "Redirecting…");
  const cancelOrder = async () => (await confirm("Cancel this order?", "This cannot be undone.", "Cancel order")) && run(() => api(`/orders/${o._id}/cancel`, { method: "PATCH" }), "Order cancelled", reload);
  const delivered = async () => (await confirm("Mark as delivered?", "Confirm you received this item.")) && run(() => api(`/orders/${o._id}/status`, { method: "PATCH", body: { status: "delivered" } }), "Marked as delivered", reload);
  const refundReq = async () => {
    const { value } = await Swal.fire({ title: "Request a refund", input: "textarea", inputPlaceholder: "Why do you need a refund?", showCancelButton: true, confirmButtonColor: "#0b7a6b" });
    if (value) run(() => api(`/orders/${o._id}/refund-request`, { method: "POST", body: { reason: value } }), null, reload);
  };
  const refund = async () => (await confirm("Refund this order?", "The payment will be refunded to the buyer via Stripe.", "Refund")) && run(() => api(`/orders/admin/${o._id}/refund`, { method: "PATCH" }), null, reload);
  const submitReview = (e) => { e.preventDefault(); run(() => api("/reviews", { method: "POST", body: { orderId: o._id, ...review } }), "Review submitted", reload); };

  return (
    <div className="space-y-6 max-w-5xl">
      <PageTitle title={`Order #${String(o._id).slice(-8)}`} sub={`Placed on ${fdate(o.createdAt)}`} action={
        <div className="flex gap-2 flex-wrap">
          {o.paymentStatus === "paid" && <button className="btn btn-sm btn-outline" onClick={() => downloadReceipt(o)}><FiDownload /> Receipt</button>}
          {isBuyer && o.status === "pending" && o.paymentStatus !== "paid" && <><button className="btn btn-sm btn-primary" onClick={pay}>Pay now</button><button className="btn btn-sm btn-outline btn-error" onClick={cancelOrder}>Cancel</button></>}
          {isBuyer && o.status === "shipped" && <button className="btn btn-sm btn-primary" onClick={delivered}>Mark as Delivered</button>}
          {isBuyer && o.paymentStatus === "paid" && !o.refundRequested && <button className="btn btn-sm btn-outline" onClick={refundReq}>Request refund</button>}
          {role === "admin" && o.paymentStatus === "paid" && <button className="btn btn-sm btn-error" onClick={refund}>Refund order</button>}
        </div>} />
      {o.refundRequested && o.paymentStatus === "paid" && <div className="alert alert-warning alert-soft">Refund requested: {o.refundReason}</div>}

      {["cancelled", "refunded"].includes(o.status) ? <div className="alert alert-error alert-soft">This order is {o.status}.</div> : (
        <ul className="steps w-full bg-base-100 border border-base-300 rounded-box p-5">
          {["Ordered", "Paid", "Shipped", "Delivered"].map((s, i) => <li key={s} className={`step ${i <= stepIdx ? "step-primary" : ""}`}>{s}</li>)}
        </ul>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-base-100 border border-base-300 rounded-box p-5">
          <h3 className="font-bold mb-3">Item</h3>
          <div className="flex gap-4"><img src={o.listing?.images?.[0]} alt="" className="size-24 rounded-xl object-cover" />
            <div><Link href={`/listings/${o.listingId}`} className="font-bold link link-hover">{o.listing?.title}</Link><p className="text-xl font-extrabold text-primary mt-1">{money(o.amount)}</p>
              <div className="flex gap-2 mt-2"><StatusBadge value={o.status} /><StatusBadge value={o.paymentStatus} /></div></div></div>
          {o.payment?.transactionId && <p className="text-xs mt-4 text-base-content/60">Transaction ID: <span className="font-mono">{o.payment.transactionId}</span></p>}
        </div>
        <div className="bg-base-100 border border-base-300 rounded-box p-5 text-sm space-y-1">
          <h3 className="font-bold mb-2 text-base">People & shipping</h3>
          <p><b>Seller:</b> {o.seller?.businessName || o.seller?.name} ({o.seller?.email})</p>
          <p><b>Buyer:</b> {o.buyer?.name} ({o.buyer?.email})</p>
          <p><b>Ship to:</b> {o.shippingAddress?.fullName}, {o.shippingAddress?.address}, {o.shippingAddress?.city}</p>
          <p><b>Phone:</b> {o.shippingAddress?.phone}</p>
        </div>
      </div>

      {isBuyer && o.status === "delivered" && !o.reviewed && (
        <form onSubmit={submitReview} className="bg-base-100 border border-base-300 rounded-box p-5 space-y-3">
          <h3 className="font-bold">Leave a review for the seller</h3>
          <div className="rating">{[1, 2, 3, 4, 5].map((n) => <input key={n} type="radio" name="rating" className="mask mask-star-2 bg-accent" checked={review.rating === n} onChange={() => setReview({ ...review, rating: n })} aria-label={`${n} star`} />)}</div>
          <textarea required minLength={3} maxLength={500} rows={3} className="textarea w-full" placeholder="Share your experience…" value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} />
          <button className="btn btn-primary btn-sm">Submit review</button>
        </form>
      )}
      {isBuyer && o.reviewed && <div className="alert alert-success alert-soft">You have reviewed this order. Thank you!</div>}
    </div>
  );
}
