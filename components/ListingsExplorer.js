"use client";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useApi, useDebounce } from "@/lib/hooks";
import { CONDITIONS } from "@/lib/format";
import ListingCard from "./ListingCard";
import { CardSkeleton, Empty, ErrorBox, Pagination } from "./ui";

const blank = { search: "", category: "", minPrice: "", maxPrice: "", condition: "", location: "", sort: "newest" };

export default function ListingsExplorer({ initialSearch = "", initialLocation = "", initialCondition = "", initialMaxPrice = "", initialSort = "", fixedCategory = "" }) {
  const [f, setF] = useState({ ...blank, search: initialSearch, location: initialLocation, condition: initialCondition, maxPrice: initialMaxPrice, sort: initialSort || blank.sort, category: fixedCategory });
  const [page, setPage] = useState(1);
  const debounced = useDebounce(f);
  const { data: cats } = useApi("/categories", { auth: false });

  const qs = new URLSearchParams({ ...Object.fromEntries(Object.entries(debounced).filter(([, v]) => v)), page, limit: 9 }).toString();
  const { data, loading, error, reload } = useApi(`/listings?${qs}`, { auth: false });
  useEffect(() => {
    setPage(1);
  }, [debounced]);
  useEffect(() => {
    setF((s) => ({ ...s, search: initialSearch, location: initialLocation, condition: initialCondition, maxPrice: initialMaxPrice, sort: initialSort || blank.sort }));
  }, [initialSearch, initialLocation, initialCondition, initialMaxPrice, initialSort]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="grid lg:grid-cols-[18rem_1fr] gap-8">
      <aside className="bg-base-100 border border-base-300 rounded-box p-5 h-fit lg:sticky lg:top-24 space-y-4">
        <label className="input w-full"><FiSearch /><input value={f.search} onChange={set("search")} placeholder="Search title or description" /></label>
        {!fixedCategory && (
          <select className="select w-full" value={f.category} onChange={set("category")}>
            <option value="">All categories</option>
            {cats?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        )}
        <div className="grid grid-cols-2 gap-2">
          <input type="number" min="0" className="input w-full" placeholder="Min ৳" value={f.minPrice} onChange={set("minPrice")} />
          <input type="number" min="0" className="input w-full" placeholder="Max ৳" value={f.maxPrice} onChange={set("maxPrice")} />
        </div>
        <select className="select w-full capitalize" value={f.condition} onChange={set("condition")}>
          <option value="">Any condition</option>
          {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input className="input w-full" placeholder="Location (e.g. Chattogram)" value={f.location} onChange={set("location")} />
        <select className="select w-full" value={f.sort} onChange={set("sort")}>
          <option value="newest">Newest first</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="popular">Most popular</option>
        </select>
        <button className="btn btn-outline btn-sm w-full" onClick={() => setF({ ...blank, category: fixedCategory })}>Clear filters</button>
      </aside>
      <section>
        {error ? <ErrorBox message={error} onRetry={reload} /> : (
          <>
            <p className="text-sm text-base-content/60 mb-4">{loading ? "Loading…" : `${data.total} listing${data.total === 1 ? "" : "s"} found`}</p>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {loading ? Array.from({ length: 6 }, (_, i) => <CardSkeleton key={i} />) : data.items.map((l) => <ListingCard key={l._id} item={l} />)}
            </div>
            {!loading && data.items.length === 0 && <Empty title="No listings match your filters" sub="Try widening your price range or clearing some filters." />}
            {data && <Pagination page={data.page} pages={data.pages} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }} />}
          </>
        )}
      </section>
    </div>
  );
}
