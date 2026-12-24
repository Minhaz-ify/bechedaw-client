"use client";
import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiMapPin, FiEye, FiStar, FiHeart } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { money, fdate, FALLBACK_IMG, listingFallback } from "@/lib/format";
import { Empty, Spinner, StatusBadge } from "@/components/ui";

export default function ListingDetails({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const { data: l, loading, error } = useApi(`/listings/${id}`);
  const reviews = useApi(l ? `/reviews/seller/${l.sellerId}` : null, { auth: false });
  const [idx, setIdx] = useState(0);

  if (loading) return <Spinner />;
  if (error) return <div className="container-x py-16"><Empty title="Listing not found" sub={error} href="/listings" cta="Browse listings" /></div>;

  const me = session?.user;
  const isOwner = me && String(l.sellerId) === String(me.id);
  const canBuy = l.status !== "sold" && ["approved", "active"].includes(l.status) && !isOwner && me?.role !== "admin";

  const buy = () => {
    if (!me) { toast.error("Please log in to buy"); return router.push("/login"); }
    router.push(`/checkout/${l._id}`);
  };
  const save = async () => {
    if (!me) return toast.error("Please log in to save listings");
    try {
      const { saved } = await api(`/users/wishlist/${l._id}`, { method: "POST" });
      toast.success(saved ? "Saved to wishlist" : "Removed from wishlist");
    } catch (e) { toast.error(e.message); }
  };

  return (
    <div className="container-x py-10 grid lg:grid-cols-[1.2fr_1fr] gap-10">
      <div>
        <div className="aspect-[4/3] rounded-box overflow-hidden bg-base-300 border border-base-300">
          <img src={l.images?.[idx] || FALLBACK_IMG} alt={l.title} onError={listingFallback(l.categoryName)} className="size-full object-cover" />
        </div>
        <div className="grid grid-cols-5 gap-3 mt-3">
          {l.images?.map((src, i) => (
            <button key={i} onClick={() => setIdx(i)} className={`aspect-square rounded-xl overflow-hidden border-2 ${i === idx ? "border-primary" : "border-transparent"}`}>
              <img src={src} alt="" onError={listingFallback(l.categoryName)} className="size-full object-cover" />
            </button>
          ))}
        </div>
        <div className="bg-base-100 border border-base-300 rounded-box p-6 mt-8">
          <h2 className="font-bold text-lg mb-2">Description</h2>
          <p className="text-base-content/70 whitespace-pre-line">{l.description}</p>
        </div>
        <div className="bg-base-100 border border-base-300 rounded-box p-6 mt-6">
          <h2 className="font-bold text-lg mb-4">Seller reviews</h2>
          {reviews.data?.length ? reviews.data.map((r) => (
            <div key={r._id} className="border-b border-base-200 last:border-0 py-3">
              <div className="flex items-center gap-2 text-sm"><b>{r.reviewer?.name}</b><span className="text-accent">{"★".repeat(r.rating)}</span><span className="text-base-content/50">{fdate(r.createdAt)}</span></div>
              <p className="text-sm text-base-content/70">{r.comment}</p>
            </div>
          )) : <p className="text-sm text-base-content/60">No reviews for this seller yet.</p>}
        </div>
      </div>

      <aside className="space-y-5 lg:sticky lg:top-24 h-fit">
        <div className="bg-base-100 border border-base-300 rounded-box p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="badge badge-primary badge-soft">{l.categoryName}</span>
            <span className="badge badge-accent capitalize">{l.condition}</span>
            {l.status !== "approved" && l.status !== "active" && <StatusBadge value={l.status} />}
          </div>
          <h1 className="text-2xl font-extrabold text-secondary">{l.title}</h1>
          <p className="text-4xl font-extrabold text-primary mt-3">{money(l.price)}</p>
          <div className="flex flex-wrap gap-4 text-sm text-base-content/60 mt-3">
            <span className="flex items-center gap-1"><FiMapPin /> {l.location}</span>
            <span className="flex items-center gap-1"><FiEye /> {l.views} views</span>
            <span>Listed {fdate(l.createdAt)}</span>
          </div>
          <div className="flex gap-3 mt-6">
            {canBuy ? <button onClick={buy} className="btn btn-primary btn-lg flex-1">Buy Now</button>
              : <button className="btn btn-disabled btn-lg flex-1">{l.status === "sold" ? "Sold" : isOwner ? "Your listing" : "Unavailable"}</button>}
            <button onClick={save} className="btn btn-outline btn-lg btn-square" aria-label="Save"><FiHeart /></button>
          </div>
          <p className="text-xs text-base-content/50 mt-3">Secure checkout · Final price is verified on our server.</p>
        </div>
        <div className="bg-base-100 border border-base-300 rounded-box p-6 flex items-center gap-4">
          <img src={l.seller?.image || `https://ui-avatars.com/api/?background=0b7a6b&color=fff&name=${encodeURIComponent(l.seller?.name || "S")}`} alt="" className="size-14 rounded-full" />
          <div>
            <p className="font-bold">{l.seller?.businessName || l.seller?.name}</p>
            <p className="text-sm text-base-content/60 flex items-center gap-1"><FiStar className="text-accent" /> {l.seller?.reviewCount ? `${l.seller.rating} (${l.seller.reviewCount} reviews)` : "No reviews yet"}</p>
            <p className="text-xs text-base-content/50">Member since {fdate(l.seller?.createdAt)}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
