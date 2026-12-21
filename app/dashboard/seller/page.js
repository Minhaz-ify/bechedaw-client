"use client";
import { FiPackage, FiShoppingBag, FiDollarSign, FiTruck } from "react-icons/fi";
import { useApi } from "@/lib/hooks";
import { money } from "@/lib/format";
import { Loadable, RecentOrders, PageTitle, StatCard, TrendChart, PieStat } from "@/components/Overview";

export default function SellerOverview() {
  const s = useApi("/stats/seller");
  return (
    <>
      <PageTitle title="Seller Overview" sub="Your store performance" />
      <Loadable state={s}>{(d) => (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard label={`Listings (${d.totals.active} active · ${d.totals.pending} pending · ${d.totals.sold} sold)`} value={d.totals.listings} icon={FiPackage} />
            <StatCard label="Orders Received" value={d.totals.orders} icon={FiShoppingBag} tone="info" />
            <StatCard label="Sales Revenue" value={money(d.totals.revenue)} icon={FiDollarSign} tone="accent" />
            <StatCard label="Pending Shipments" value={d.totals.pendingShipments} icon={FiTruck} tone="error" />
          </div>
          <div className="grid lg:grid-cols-2 gap-5">
            <TrendChart title="Monthly revenue & orders" data={d.monthly} lines={["revenue", "orders"]} />
            <PieStat title="Listing status" data={d.listingStatus} />
          </div>
          <RecentOrders rows={d.recent} />
        </div>
      )}</Loadable>
    </>
  );
}
