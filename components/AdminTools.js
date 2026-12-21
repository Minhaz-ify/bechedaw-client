"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiSearch } from "react-icons/fi";
import { api } from "@/lib/api";
import { useDebounce } from "@/lib/hooks";
import { Pagination } from "./ui";

export const doAction = async (fn, reload) => {
  try {
    const r = await fn();
    toast.success(r?.message || "Done");
    reload?.();
  } catch (e) {
    toast.error(e.message);
  }
};
export const patch = (path, body) => api(path, { method: "PATCH", body });

export function useFilters(initial = {}) {
  const [f, setF] = useState({ search: "", ...initial });
  const [page, setPage] = useState(1);
  const d = useDebounce(f);
  const qs = new URLSearchParams({ ...Object.fromEntries(Object.entries(d).filter(([, v]) => v)), page, limit: 10 }).toString();
  return { f, setF: (v) => { setF(v); setPage(1); }, page, setPage, qs };
}

export const Toolbar = ({ f, setF, placeholder = "Search…", children }) => (
  <div className="flex flex-wrap gap-3 mb-4">
    <label className="input input-sm w-full sm:w-72"><FiSearch /><input value={f.search} onChange={(e) => setF({ ...f, search: e.target.value })} placeholder={placeholder} /></label>
    {children}
  </div>
);

export const Pager = ({ data, setPage }) => data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />;
