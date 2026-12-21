"use client";
import { FiShoppingBag, FiDollarSign, FiHeart } from "react-icons/fi";
import { useApi } from "@/lib/hooks";
import { money, fdate } from "@/lib/format";
import { Loadable, RecentOrders, PageTitle, StatCard, TrendChart } from "@/components/Overview";

export default function UserOverview() {
  const s = useApi("/stats/user");
  return (
    <>
      <PageTitle title="Overview" sub="Your buying activity at a glance" />
      <Loadable state={s}>{(d) => (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <StatCard label="Total Orders" value={d.totals.orders} icon={FiShoppingBag} />
            <StatCard label="Total Spent" value={money(d.totals.spent)} icon={FiDollarSign} tone="accent" />
            <StatCard label="Wishlist" value={d.totals.wishlist} icon={FiHeart} tone="error" />
          </div>
          <TrendChart title="Monthly spending" data={d.monthly} lines={["revenue", "orders"]} />
          <RecentOrders rows={d.recent} base="/dashboard/user/orders" />
          <div>
            <h3 className="font-bold text-secondary mb-3">Recent Reviews</h3>
            {d.reviews.length ? d.reviews.map((r) => (
              <div key={r._id} className="bg-base-100 border border-base-300 rounded-box p-4 mb-2"><b>{r.listing?.title}</b> <span className="text-accent">{"★".repeat(r.rating)}</span> <span className="text-xs text-base-content/50">{fdate(r.createdAt)}</span><p className="text-sm text-base-content/70">{r.comment}</p></div>
            )) : <p className="text-sm text-base-content/60">You haven't written any reviews yet.</p>}
          </div>
        </div>
      )}</Loadable>
    </>
  );
}
