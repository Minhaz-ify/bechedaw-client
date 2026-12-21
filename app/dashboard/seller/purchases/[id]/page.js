"use client";
import { use } from "react";
import { OrderDetails } from "@/components/OrderViews";
export default function Page({ params }) { return <OrderDetails id={use(params).id} role="seller" />; }
