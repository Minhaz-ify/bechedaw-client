"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiX } from "react-icons/fi";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { uploadImage } from "@/lib/upload";
import { CONDITIONS } from "@/lib/format";

export default function ListingForm({ initial }) {
  const router = useRouter();
  const { data: cats } = useApi("/categories", { auth: false });
  const [images, setImages] = useState(initial?.images || []);
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);

  const addImages = async (e) => {
    const files = [...e.target.files].slice(0, 6 - images.length);
    if (!files.length) return;
    setUploading(true);
    try {
      const urls = await Promise.all(files.map(uploadImage));
      setImages((i) => [...i, ...urls]);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target));
    if (!v.categoryId) return toast.error("Please select a category");
    if (!(Number(v.price) > 0)) return toast.error("Price must be greater than 0");
    if (!images.length) return toast.error("Add at least one image");
    setBusy(true);
    try {
      await api(initial ? `/listings/${initial._id}` : "/listings", { method: initial ? "PUT" : "POST", body: { ...v, price: Number(v.price), images } });
      toast.success(initial ? "Listing updated — sent for re-approval" : "Listing submitted for admin approval");
      router.push("/dashboard/seller/listings");
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="bg-base-100 border border-base-300 rounded-box p-6 space-y-4 max-w-3xl">
      <input name="title" required minLength={3} defaultValue={initial?.title} placeholder="Title" className="input w-full" />
      <textarea name="description" required minLength={10} rows={4} defaultValue={initial?.description} placeholder="Describe the item, its condition and any defects" className="textarea w-full" />
      <div className="grid sm:grid-cols-2 gap-4">
        <select name="categoryId" required defaultValue={initial?.categoryId || ""} className="select w-full">
          <option value="" disabled>Select category</option>
          {cats?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select name="condition" required defaultValue={initial?.condition || "used"} className="select w-full capitalize">
          {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input name="price" type="number" min="1" step="1" required defaultValue={initial?.price} placeholder="Price (BDT)" className="input w-full" />
        <input name="location" required minLength={2} defaultValue={initial?.location} placeholder="Location (city)" className="input w-full" />
      </div>
      <div>
        <label className="text-sm font-semibold">Images ({images.length}/6)</label>
        <div className="flex flex-wrap gap-3 mt-2">
          {images.map((src, i) => (
            <div key={src} className="relative size-24">
              <img src={src} alt="" className="size-full rounded-xl object-cover" />
              <button type="button" aria-label="Remove image" onClick={() => setImages(images.filter((_, j) => j !== i))} className="absolute -top-2 -right-2 btn btn-circle btn-xs btn-error"><FiX /></button>
            </div>
          ))}
          {images.length < 6 && (
            <label className="size-24 grid place-items-center rounded-xl border-2 border-dashed border-base-300 cursor-pointer text-xs text-center hover:border-primary">
              {uploading ? <span className="loading loading-spinner" /> : "+ Add"}
              <input type="file" accept="image/*" multiple hidden onChange={addImages} />
            </label>
          )}
        </div>
      </div>
      <button className="btn btn-primary" disabled={busy || uploading}>{busy ? <span className="loading loading-spinner" /> : initial ? "Save changes" : "Submit listing"}</button>
    </form>
  );
}
