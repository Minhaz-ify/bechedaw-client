"use client";
import { useApi } from "@/lib/hooks";
import { fdate } from "@/lib/format";
import { DataTable, Empty, ErrorBox, PageTitle, TableSkeleton } from "@/components/ui";

export default function Reviews() {
  const { data, loading, error, reload } = useApi("/reviews/mine");
  return (
    <>
      <PageTitle title="My Reviews" sub="Reviews you've left for sellers. Only delivered orders can be reviewed, once each." />
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <DataTable rows={data} empty={<Empty title="No reviews yet" sub="After an order is delivered you can review it from the order page." />}
          columns={[{ h: "Listing", c: (r) => r.listing?.title }, { h: "Rating", c: (r) => <span className="text-accent">{"★".repeat(r.rating)}</span> }, { h: "Comment", c: (r) => <span className="line-clamp-2 min-w-48">{r.comment}</span> }, { h: "Date", c: (r) => fdate(r.createdAt) }]} />
      )}
    </>
  );
}
