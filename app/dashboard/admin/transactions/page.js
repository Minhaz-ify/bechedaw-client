"use client";
import { useApi } from "@/lib/hooks";
import { money, fdate } from "@/lib/format";
import { useFilters, Toolbar, Pager } from "@/components/AdminTools";
import { DataTable, ErrorBox, PageTitle, StatCard, StatusBadge, TableSkeleton } from "@/components/ui";
import { FiDollarSign } from "react-icons/fi";

export default function Transactions() {
  const { f, setF, page, setPage, qs } = useFilters({ status: "" });
  const { data, loading, error, reload } = useApi(`/payments/admin/all?${qs}&page=${page}`);
  return (
    <>
      <PageTitle title="Transactions" sub="All payment transactions across the platform" />
      {data && <div className="max-w-xs mb-5"><StatCard label="Total revenue (paid)" value={money(data.revenue)} icon={FiDollarSign} /></div>}
      <Toolbar f={f} setF={setF} placeholder="Transaction, order ID or user">
        <select className="select select-sm" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}><option value="">Any status</option>{["pending", "paid", "failed", "refunded"].map((s) => <option key={s}>{s}</option>)}</select>
      </Toolbar>
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <>
          <DataTable rows={data.items} columns={[
            { h: "Transaction", c: (p) => <span className="font-mono text-xs">{p.transactionId}</span> },
            { h: "Order", c: (p) => <span className="font-mono text-xs">#{String(p.orderId).slice(-8)}</span> },
            { h: "Buyer", c: (p) => p.buyer?.name },
            { h: "Seller", c: (p) => p.seller?.name },
            { h: "Amount", c: (p) => <b>{money(p.amount)}</b> },
            { h: "Method", c: (p) => <span className="capitalize">{p.method}</span> },
            { h: "Status", c: (p) => <StatusBadge value={p.status} /> },
            { h: "Date", c: (p) => fdate(p.createdAt) },
          ]} />
          <Pager data={data} setPage={setPage} />
        </>
      )}
    </>
  );
}
