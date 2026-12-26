"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ListingsExplorer from "@/components/ListingsExplorer";
import { Spinner } from "@/components/ui";

function Inner() {
  const sp = useSearchParams();
  return (
    <ListingsExplorer
      initialSearch={sp.get("search") || ""}
      initialLocation={sp.get("location") || ""}
      initialCondition={sp.get("condition") || ""}
      initialMaxPrice={sp.get("maxPrice") || ""}
      initialSort={sp.get("sort") || ""}
    />
  );
}

export default function ListingsPage() {
  return (
    <div className="container-x py-10">
      <h1 className="text-3xl font-extrabold text-secondary">Browse Listings</h1>
      <p className="text-base-content/60 mb-8">Search, filter and sort approved listings from verified sellers.</p>
      <Suspense fallback={<Spinner />}><Inner /></Suspense>
    </div>
  );
}
