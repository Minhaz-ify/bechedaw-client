"use client";
import { useApi } from "@/lib/hooks";
import ListingCard from "@/components/ListingCard";
import { Empty, ErrorBox, PageTitle, CardSkeleton } from "@/components/ui";

export default function Wishlist() {
  const { data, loading, error, reload } = useApi("/users/wishlist");
  return (
    <>
      <PageTitle title="Wishlist" sub="Listings you saved for later" />
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">{Array.from({ length: 4 }, (_, i) => <CardSkeleton key={i} />)}</div>
        : data.items.length ? <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">{data.items.map((l) => <ListingCard key={l._id} item={l} saved onToggle={reload} />)}</div>
        : <Empty title="Your wishlist is empty" sub="Tap the heart on any listing to save it." href="/listings" cta="Browse listings" />}
    </>
  );
}
