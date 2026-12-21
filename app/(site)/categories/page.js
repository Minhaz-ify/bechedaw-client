"use client";
import Link from "next/link";
import { useApi } from "@/lib/hooks";
import { Empty, ErrorBox } from "@/components/ui";

export default function CategoriesPage() {
  const { data, loading, error, reload } = useApi("/categories", { auth: false });
  return (
    <div className="container-x py-10">
      <h1 className="text-3xl font-extrabold text-secondary">Categories</h1>
      <p className="text-base-content/60 mb-8">Find exactly what you need by category.</p>
      {error ? <ErrorBox message={error} onRetry={reload} /> : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {loading ? Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton aspect-[4/3] rounded-box" />) : data.map((c) => (
            <Link key={c._id} href={`/categories/${c._id}`} className="card-lift group bg-base-100 border border-base-300 rounded-box overflow-hidden">
              <div className="aspect-[4/3] bg-base-300 overflow-hidden"><img src={c.image} alt={c.name} className="size-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" /></div>
              <div className="p-4"><h3 className="font-bold text-secondary">{c.name}</h3><p className="text-xs text-base-content/60 line-clamp-1">{c.description}</p><p className="text-sm text-primary font-semibold mt-1">{c.listingCount} listings</p></div>
            </Link>
          ))}
        </div>
      )}
      {!loading && data?.length === 0 && <Empty title="No categories yet" />}
    </div>
  );
}
