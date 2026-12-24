"use client";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiMapPin, FiHeart } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { money, FALLBACK_IMG, listingFallback } from "@/lib/format";

export default function ListingCard({ item, saved = false, onToggle }) {
  const { data: session } = authClient.useSession();
  const [isSaved, setSaved] = useState(saved);

  const toggle = async (e) => {
    e.preventDefault();
    if (!session) return toast.error("Please log in to save listings");
    try {
      const { saved } = await api(`/users/wishlist/${item._id}`, { method: "POST" });
      setSaved(saved);
      toast.success(saved ? "Saved to wishlist" : "Removed from wishlist");
      onToggle?.();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="card-lift h-full flex flex-col bg-base-100 rounded-box border border-base-300 overflow-hidden">
      <div className="relative aspect-[4/3] bg-base-300">
        <img src={item.images?.[0] || FALLBACK_IMG} alt={item.title} onError={listingFallback(item.categoryName)} className="size-full object-cover" loading="lazy" />
        <span className="absolute top-3 left-3 badge badge-accent capitalize font-semibold">{item.condition}</span>
        {item.status === "sold" && <span className="absolute inset-0 grid place-items-center bg-black/50 text-white font-bold text-lg">SOLD</span>}
        <button onClick={toggle} aria-label="Save to wishlist" className="absolute top-3 right-3 btn btn-circle btn-sm bg-white/90 border-0">
          <FiHeart className={isSaved ? "fill-error text-error" : ""} />
        </button>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-bold uppercase tracking-wide text-primary">{item.categoryName || "General"}</span>
        <h3 className="font-bold text-secondary line-clamp-1 mt-1">{item.title}</h3>
        <p className="text-sm text-base-content/60 line-clamp-2 mt-1 min-h-10">{item.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-extrabold text-secondary">{money(item.price)}</span>
          <span className="flex items-center gap-1 text-xs text-base-content/60">
            <FiMapPin /> {item.location}
          </span>
        </div>
        <Link href={`/listings/${item._id}`} className="btn btn-primary btn-sm mt-auto w-full" style={{ marginTop: "1rem" }}>
          View Details
        </Link>
      </div>
    </div>
  );
}
