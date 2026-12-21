"use client";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useApi } from "@/lib/hooks";
import { api } from "@/lib/api";
import { uploadImage } from "@/lib/upload";
import { confirm } from "@/components/OrderViews";
import { doAction } from "@/components/AdminTools";
import { DataTable, ErrorBox, PageTitle, StatusBadge, TableSkeleton } from "@/components/ui";

export default function Categories() {
  const { data, loading, error, reload } = useApi("/categories/admin/all");
  const modal = useRef(null);
  const [edit, setEdit] = useState(null);
  const [busy, setBusy] = useState(false);

  const open = (c) => { setEdit(c || {}); modal.current.showModal(); };
  const save = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    setBusy(true);
    try {
      let image = edit.image || "";
      if (fd.get("photo")?.size) image = await uploadImage(fd.get("photo"));
      const body = { name: fd.get("name"), description: fd.get("description"), image, isActive: fd.get("isActive") === "on" };
      await api(edit._id ? `/categories/${edit._id}` : "/categories", { method: edit._id ? "PUT" : "POST", body });
      toast.success("Category saved");
      modal.current.close();
      reload();
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  };

  return (
    <>
      <PageTitle title="Manage Categories" action={<button className="btn btn-primary btn-sm" onClick={() => open()}>+ Add category</button>} />
      {loading ? <TableSkeleton /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <DataTable rows={data} columns={[
          { h: "Category", c: (c) => <div className="flex items-center gap-3 min-w-48"><img src={c.image} alt="" className="size-11 rounded-lg object-cover bg-base-300" /><div className="leading-tight"><p className="font-semibold">{c.name}</p><p className="text-xs text-base-content/60 line-clamp-1">{c.description}</p></div></div> },
          { h: "Live listings", c: (c) => c.listingCount },
          { h: "Status", c: (c) => <StatusBadge value={c.isActive ? "active" : "rejected"} /> },
          { h: "Actions", c: (c) => (
            <div className="flex gap-2">
              <button className="btn btn-xs btn-outline" onClick={() => open(c)}>Edit</button>
              <button className="btn btn-xs btn-error btn-outline" onClick={async () => (await confirm("Delete category?", c.name, "Delete")) && doAction(() => api(`/categories/${c._id}`, { method: "DELETE" }), reload)}>Delete</button>
            </div>) },
        ]} />
      )}
      <dialog ref={modal} className="modal">
        <form key={edit?._id || "new"} onSubmit={save} className="modal-box space-y-3">
          <h3 className="font-bold text-lg">{edit?._id ? "Edit" : "Add"} category</h3>
          <input name="name" required minLength={2} defaultValue={edit?.name} placeholder="Name" className="input w-full" />
          <textarea name="description" rows={2} defaultValue={edit?.description} placeholder="Description" className="textarea w-full" />
          <input name="photo" type="file" accept="image/*" className="file-input w-full" />
          <label className="flex items-center gap-2"><input name="isActive" type="checkbox" className="toggle toggle-primary" defaultChecked={edit?.isActive ?? true} /> Active</label>
          <div className="modal-action"><button type="button" className="btn" onClick={() => modal.current.close()}>Cancel</button><button className="btn btn-primary" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : "Save"}</button></div>
        </form>
        <form method="dialog" className="modal-backdrop"><button>close</button></form>
      </dialog>
    </>
  );
}
