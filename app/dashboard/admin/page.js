"use client";
import { FiUsers, FiBriefcase, FiPackage, FiShoppingBag, FiDollarSign, FiClock } from "react-icons/fi";
import { useApi } from "@/lib/hooks";
import { money } from "@/lib/format";
import { Loadable, PageTitle, StatCard, TrendChart, PieStat, BarsChart } from "@/components/Overview";
import { DataTable } from "@/components/ui";

export default function AdminOverview() {
  const s = useApi("/stats/admin");
  const merged = (d) => {
    const map = {};
    d.monthly.forEach((m) => (map[m.month] = { month: m.month, orders: m.orders, revenue: m.revenue }));
    d.monthlyListings.forEach((m) => (map[m.month] = { ...(map[m.month] || { month: m.month }), listings: m.listings }));
    return Object.values(map).sort((a, b) => a.month.localeCompare(b.month));
  };
  return (
    <>
      <PageTitle title="Platform Overview" sub="Live statistics from MongoDB aggregation pipelines" />
      <Loadable state={s}>{(d) => (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <StatCard label="Total Users" value={d.totals.users} icon={FiUsers} />
            <StatCard label={`Sellers (${d.totals.pendingSellers} pending)`} value={d.totals.sellers} icon={FiBriefcase} tone="info" />
            <StatCard label="Total Listings" value={d.totals.listings} icon={FiPackage} tone="accent" />
            <StatCard label="Total Orders" value={d.totals.orders} icon={FiShoppingBag} tone="success" />
            <StatCard label="Total Revenue" value={money(d.totals.revenue)} icon={FiDollarSign} />
            <StatCard label="Pending Applications" value={d.totals.pendingApplications} icon={FiClock} tone="error" />
          </div>
          <div className="grid lg:grid-cols-2 gap-5">
            <TrendChart title="Monthly listings, orders & revenue" data={merged(d)} lines={["listings", "orders", "revenue"]} />
            <PieStat title="Listing status distribution" data={d.listingStatus} />
            <BarsChart title="Most popular categories (by listings)" data={d.popularCategories} />
            <TrendChart title="Seller application trend" data={d.applicationTrend} lines={["approved", "rejected", "pending"]} />
          </div>
          <div>
            <h3 className="font-bold text-secondary mb-3">Top sellers by revenue</h3>
            <DataTable rows={d.topSellers} columns={[{ h: "Seller", c: (s) => s.name }, { h: "Orders", c: (s) => s.orders }, { h: "Revenue", c: (s) => <b>{money(s.revenue)}</b> }]} />
          </div>
        </div>
      )}</Loadable>
    </>
  );
}
