export const money = (n) => `৳${Number(n || 0).toLocaleString("en-BD")}`;
export const fdate = (d) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-");
export const CONDITIONS = ["new", "like-new", "used", "refurbished"];
export const dashboardPath = (role) => (role === "admin" ? "/dashboard/admin" : role === "seller" ? "/dashboard/seller" : "/dashboard/user");
export const ordersPath = (role) => (role === "admin" ? "/dashboard/admin/orders" : role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders");
export const FALLBACK_IMG = "https://placehold.co/800x600/e7e3d8/1c2b2d?text=Bechedaw";
