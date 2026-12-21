"use client";
import { MyOrders } from "@/components/OrderViews";
import { PageTitle } from "@/components/ui";
export default function Page() { return <><PageTitle title="My Purchases" sub="Orders you placed as a buyer" /><MyOrders base="/dashboard/seller/purchases" /></>; }
