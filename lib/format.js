export const money = (n) => `৳${Number(n || 0).toLocaleString("en-BD")}`;
export const fdate = (d) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-");
export const CONDITIONS = ["new", "like-new", "used", "refurbished"];
export const dashboardPath = (role) => (role === "admin" ? "/dashboard/admin" : role === "seller" ? "/dashboard/seller" : "/dashboard/user");
export const ordersPath = (role) => (role === "admin" ? "/dashboard/admin/orders" : role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders");
export const FALLBACK_IMG = "/seed/electronics.svg";
export const CATEGORY_IMG = {
  Electronics: "/images/electronics.jpg", Furniture: "/images/furniture.jpg", Vehicles: "/images/vehicles.jpg",
  Books: "/images/books.jpg", Fashion: "/images/fashion.jpg", "Home Appliances": "/images/appliances.jpg",
};
// If a product photo is missing, show its category photo first, then the generic tile
export const listingFallback = (categoryName) => (e) => {
  const el = e.currentTarget;
  if (!el.dataset.tried && CATEGORY_IMG[categoryName]) {
    el.dataset.tried = "1";
    el.src = CATEGORY_IMG[categoryName];
  } else {
    el.onerror = null;
    el.src = FALLBACK_IMG;
  }
};
export const imgFallback = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_IMG;
};
