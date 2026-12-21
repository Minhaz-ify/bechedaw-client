"use client";
import Link from "next/link";
import { useApi } from "@/lib/hooks";
import { money, fdate } from "@/lib/format";
import { DataTable, Empty, ErrorBox, PageTitle, StatCard, StatusBadge, TableSkeleton } from "./ui";
import { TrendChart, PieStat, BarsChart } from "./Charts";

export const RecentOrders = ({ rows, base }) => (
  <div>
    <h3 className="font-bold text-secondary mb-3">Recent Orders</h3>
    <DataTable
      rows={rows}
      empty={<Empty title="No orders yet" />}
      columns={[
        { h: "Listing", c: (o) => o.listing?.title || "-" },
        { h: "Buyer", c: (o) => o.buyer?.name || "-" },
        { h: "Amount", c: (o) => money(o.amount) },
        { h: "Status", c: (o) => <StatusBadge value={o.status} /> },
        { h: "Date", c: (o) => fdate(o.createdAt) },
        { h: "", c: (o) => base && <Link className="link link-primary text-sm" href={`${base}/${o._id}`}>View</Link> },
      ]}
    />
  </div>
);

export function Loadable({ state, children }) {
  if (state.loading) return <TableSkeleton rows={6} />;
  if (state.error) return <ErrorBox message={state.error} onRetry={state.reload} />;
  return children(state.data);
}

export { PageTitle, StatCard, TrendChart, PieStat, BarsChart };
