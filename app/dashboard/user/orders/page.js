"use client";
import { MyOrders } from "@/components/OrderViews";
import { PageTitle } from "@/components/ui";
export default function Page() {
  return <><PageTitle title="My Orders" sub="Track purchases, confirm delivery and leave reviews" /><MyOrders base="/dashboard/user/orders" /></>;
}
