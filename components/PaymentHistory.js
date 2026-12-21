"use client";
import { useApi } from "@/lib/hooks";
import { money, fdate } from "@/lib/format";
import { DataTable, Empty, ErrorBox, PageTitle, StatusBadge, TableSkeleton } from "./ui";

export default function PaymentHistory({ as = "buyer" }) {
  const { data, loading, error, reload } = useApi(`/payments/history?as=${as}`);
  const cols = [
    { h: "Transaction", c: (p) => <span className="font-mono text-xs">{p.transactionId}</span> },
    { h: "Listing", c: (p) => p.listing?.title || "-" },
    { h: as === "seller" ? "Buyer" : "Seller", c: (p) => (as === "seller" ? p.buyer?.name : p.seller?.name) },
    { h: "Amount", c: (p) => <b>{money(p.amount)}</b> },
    { h: "Method", c: (p) => <span className="capitalize">{p.method}</span> },
    { h: "Status", c: (p) => <StatusBadge value={p.status} /> },
    { h: "Date", c: (p) => fdate(p.createdAt) },
  ];
  return (
    <>
      <PageTitle title="Payment History" sub={as === "seller" ? "Payments received for your listings" : "Your payment transactions"} />
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : <DataTable columns={cols} rows={data.items} empty={<Empty title="No payments yet" />} />}
    </>
  );
}
