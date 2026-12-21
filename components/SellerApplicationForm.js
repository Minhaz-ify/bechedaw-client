"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { uploadImage } from "@/lib/upload";
import { authClient } from "@/lib/auth-client";
import { StatusBadge, Spinner } from "./ui";

export default function SellerApplicationForm() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const { data: app, loading, reload } = useApi("/seller-applications/mine");
  const [busy, setBusy] = useState(false);
  const user = session?.user;

  if (loading) return <Spinner className="py-10" />;
  if (user?.role === "seller" && user?.sellerStatus === "approved")
    return <div className="alert alert-success alert-soft">You are an approved seller. <button className="btn btn-sm btn-primary" onClick={() => router.push("/dashboard/seller")}>Go to seller dashboard</button></div>;
  if (app?.status === "pending")
    return <div className="alert alert-warning alert-soft block"><p className="font-bold">Application pending <StatusBadge value="pending" /></p><p className="text-sm">An admin is reviewing "{app.businessName}". You'll be notified once a decision is made.</p></div>;

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const file = fd.get("doc");
    if (!file?.size) return toast.error("Please upload your NID or a supporting document");
    setBusy(true);
    try {
      const nidOrDocument = await uploadImage(file);
      await api("/seller-applications", { method: "POST", body: { businessName: fd.get("businessName"), businessDescription: fd.get("businessDescription"), nidOrDocument } });
      toast.success("Application submitted!");
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      {app?.status === "rejected" && <div className="alert alert-error alert-soft">Your previous application was rejected. You may apply again with updated details.</div>}
      <form onSubmit={submit} className="bg-base-100 border border-base-300 rounded-box p-6 space-y-4 max-w-xl">
        <input name="businessName" required minLength={2} placeholder="Business / shop name" className="input w-full" />
        <textarea name="businessDescription" required minLength={10} rows={4} placeholder="Describe what you plan to sell" className="textarea w-full" />
        <div><label className="text-xs text-base-content/60">NID / supporting document (image)</label><input name="doc" type="file" accept="image/*" className="file-input w-full" /></div>
        <button className="btn btn-primary" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : "Submit application"}</button>
      </form>
    </div>
  );
}
