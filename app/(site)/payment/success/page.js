"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiCheckCircle, FiAlertTriangle } from "react-icons/fi";
import { useApi } from "@/lib/hooks";
import { money } from "@/lib/format";
import { Spinner } from "@/components/ui";
import RoleGuard from "@/components/RoleGuard";

function Inner() {
  const sp = useSearchParams();
  const orderId = sp.get("orderId");
  const { data: o, loading } = useApi(orderId ? `/orders/${orderId}` : null);
  if (loading || !o) return <Spinner />;
  const refunded = sp.get("refunded") || o.paymentStatus === "refunded";
  return (
    <div className="container-x py-16 grid place-items-center">
      <div className="max-w-md w-full bg-base-100 border border-base-300 rounded-box p-8 text-center">
        {refunded ? <FiAlertTriangle className="size-16 text-warning mx-auto" /> : <FiCheckCircle className="size-16 text-success mx-auto" />}
        <h1 className="text-2xl font-extrabold mt-4">{refunded ? "Item no longer available" : "Payment successful!"}</h1>
        <p className="text-base-content/60 mt-2">{refunded ? "Someone else purchased this item first. Your payment was refunded automatically." : `We received ${money(o.amount)} for "${o.listing?.title}". The seller has been notified.`}</p>
        {o.payment?.transactionId && <p className="text-xs mt-3 text-base-content/50">Transaction: {o.payment.transactionId}</p>}
        <div className="flex gap-3 justify-center mt-6">
          <Link href={`/orders/${o._id}`} className="btn btn-primary">View order</Link>
          <Link href="/listings" className="btn btn-outline">Keep browsing</Link>
        </div>
      </div>
    </div>
  );
}

export default function Success() {
  return <RoleGuard roles={["user", "seller"]}><Suspense fallback={<Spinner />}><Inner /></Suspense></RoleGuard>;
}
