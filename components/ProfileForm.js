"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { uploadImage } from "@/lib/upload";
import { PageTitle, Spinner } from "./ui";

export default function ProfileForm() {
  const { data: me, loading, reload } = useApi("/users/me");
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState("");
  useEffect(() => {
    if (me) setPreview(me.image || "");
  }, [me]);
  if (loading) return <Spinner />;
  const isSeller = me.role === "seller";

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    setBusy(true);
    try {
      const body = Object.fromEntries([...fd].filter(([k]) => k !== "photo"));
      const file = fd.get("photo");
      if (file?.size) body.image = await uploadImage(file);
      await api("/users/me", { method: "PATCH", body });
      toast.success("Profile updated");
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <PageTitle title="Profile Settings" sub={`${me.email} · ${me.role}`} />
      <form onSubmit={submit} className="bg-base-100 border border-base-300 rounded-box p-6 space-y-4">
        <div className="flex items-center gap-4">
          <img src={preview || `https://ui-avatars.com/api/?background=0b7a6b&color=fff&name=${encodeURIComponent(me.name)}`} alt="" className="size-20 rounded-full object-cover" />
          <input name="photo" type="file" accept="image/*" className="file-input file-input-sm" onChange={(e) => e.target.files[0] && setPreview(URL.createObjectURL(e.target.files[0]))} />
        </div>
        <input name="name" required minLength={2} defaultValue={me.name} placeholder="Full name" className="input w-full" />
        <input name="phone" defaultValue={me.phone || ""} placeholder="Phone number" className="input w-full" />
        <input name="address" defaultValue={me.address || ""} placeholder="Address" className="input w-full" />
        {isSeller && (
          <>
            <input name="businessName" defaultValue={me.businessName || ""} placeholder="Business name" className="input w-full" />
            <textarea name="businessDescription" rows={3} defaultValue={me.businessDescription || ""} placeholder="Business description" className="textarea w-full" />
          </>
        )}
        <button className="btn btn-primary" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : "Save changes"}</button>
      </form>
    </div>
  );
}
