"use client";
import { useApi } from "@/lib/hooks";
import { fdate } from "@/lib/format";
import { api } from "@/lib/api";
import { confirm } from "@/components/OrderViews";
import { doAction } from "@/components/AdminTools";
import { DataTable, Empty, ErrorBox, PageTitle, TableSkeleton } from "@/components/ui";

export default function AdminReviews() {
  const { data, loading, error, reload } = useApi("/reviews/admin/all");
  return (
    <>
      <PageTitle title="Manage Reviews" sub="Remove abusive or fraudulent reviews" />
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <DataTable rows={data} empty={<Empty title="No reviews yet" />} columns={[
          { h: "Reviewer", c: (r) => r.reviewer?.name },
          { h: "Listing", c: (r) => r.listing?.title },
          { h: "Rating", c: (r) => <span className="text-accent">{"★".repeat(r.rating)}</span> },
          { h: "Comment", c: (r) => <span className="line-clamp-2 min-w-48">{r.comment}</span> },
          { h: "Date", c: (r) => fdate(r.createdAt) },
          { h: "", c: (r) => <button className="btn btn-xs btn-error btn-outline" onClick={async () => (await confirm("Remove review?", "This cannot be undone.", "Remove")) && doAction(() => api(`/reviews/admin/${r._id}`, { method: "DELETE" }), reload)}>Remove</button> },
        ]} />
      )}
    </>
  );
}
