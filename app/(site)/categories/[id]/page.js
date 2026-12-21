"use client";
import { use } from "react";
import { useApi } from "@/lib/hooks";
import ListingsExplorer from "@/components/ListingsExplorer";
import { Spinner } from "@/components/ui";

export default function CategoryPage({ params }) {
  const { id } = use(params);
  const { data, loading, error } = useApi(`/categories/${id}`, { auth: false });
  if (loading) return <Spinner />;
  if (error) return <div className="container-x py-20 text-center"><h1 className="text-2xl font-bold">Category not found</h1></div>;
  return (
    <div className="container-x py-10">
      <h1 className="text-3xl font-extrabold text-secondary">{data.name}</h1>
      <p className="text-base-content/60 mb-8">{data.description}</p>
      <ListingsExplorer fixedCategory={id} />
    </div>
  );
}
