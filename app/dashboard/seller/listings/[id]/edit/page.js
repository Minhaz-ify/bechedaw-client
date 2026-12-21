"use client";
import { use } from "react";
import { useApi } from "@/lib/hooks";
import ListingForm from "@/components/ListingForm";
import { ErrorBox, PageTitle, Spinner } from "@/components/ui";

export default function EditListing({ params }) {
  const { id } = use(params);
  const { data, loading, error } = useApi(`/listings/${id}`);
  if (loading) return <Spinner />;
  if (error) return <ErrorBox message={error} />;
  return <><PageTitle title="Edit Listing" sub="Saving sends the listing back for admin re-approval. Listings with active orders can't be edited." /><ListingForm initial={data} /></>;
}
