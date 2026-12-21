"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { api, clearToken } from "@/lib/api";
import { uploadImage } from "@/lib/upload";

export default function Register() {
  const router = useRouter();
  const [role, setRole] = useState("user");
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const v = Object.fromEntries(fd);
    const errs = {};
    if (v.name.trim().length < 2) errs.name = "Name must be at least 2 characters";
    if (v.password.length < 6) errs.password = "Minimum 6 characters";
    else if (!/[A-Z]/.test(v.password) || !/[a-z]/.test(v.password)) errs.password = "Include at least one uppercase and one lowercase letter";
    if (role === "seller") {
      if (!v.businessName?.trim()) errs.businessName = "Business name is required";
      if ((v.businessDescription || "").trim().length < 10) errs.businessDescription = "Describe your business (min 10 characters)";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    try {
      let image;
      const file = fd.get("photo");
      if (file?.size) image = await uploadImage(file);
      const { error } = await authClient.signUp.email({
        name: v.name.trim(), email: v.email, password: v.password, image,
        role, ...(role === "seller" ? { businessName: v.businessName.trim(), businessDescription: v.businessDescription.trim() } : {}),
      });
      if (error) throw new Error(error.message?.toLowerCase().includes("exist") ? "An account with this email already exists" : error.message || "Registration failed");
      clearToken();
      if (role === "seller") {
        await api("/seller-applications", { method: "POST", body: { businessName: v.businessName.trim(), businessDescription: v.businessDescription.trim() } }).catch(() => {});
        toast.success("Account created! Your seller application is pending admin approval.");
      } else toast.success("Account created successfully!");
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };
  const Err = ({ k }) => (errors[k] ? <p className="text-error text-xs mt-1">{errors[k]}</p> : null);

  return (
    <div className="container-x py-12 grid place-items-center">
      <div className="w-full max-w-lg bg-base-100 border border-base-300 rounded-box p-8">
        <h1 className="text-2xl font-extrabold text-secondary">Create your account</h1>
        <p className="text-sm text-base-content/60 mb-6">Join the community marketplace.</p>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[["user", "I want to Buy"], ["seller", "I want to Sell"]].map(([val, label]) => (
            <label key={val} className={`cursor-pointer rounded-xl border-2 p-3 text-center font-semibold ${role === val ? "border-primary bg-primary/5 text-primary" : "border-base-300"}`}>
              <input type="radio" name="role" className="hidden" checked={role === val} onChange={() => setRole(val)} />{label}
            </label>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div><input name="name" required placeholder="Full name" className="input w-full" /><Err k="name" /></div>
          <input name="email" type="email" required placeholder="Email" className="input w-full" />
          <div><input name="password" type="password" required placeholder="Password" className="input w-full" /><Err k="password" /></div>
          <div><label className="text-xs text-base-content/60">Profile image (optional)</label><input name="photo" type="file" accept="image/*" className="file-input w-full" /></div>
          {role === "seller" && (
            <>
              <div><input name="businessName" placeholder="Business / shop name" className="input w-full" /><Err k="businessName" /></div>
              <div><textarea name="businessDescription" rows={3} placeholder="What do you plan to sell?" className="textarea w-full" /><Err k="businessDescription" /></div>
              <p className="text-xs text-base-content/60">Seller accounts require admin approval before you can create listings.</p>
            </>
          )}
          <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : "Register"}</button>
        </form>
        <p className="text-sm text-center mt-6">Already have an account? <Link href="/login" className="link link-primary font-semibold">Login</Link></p>
      </div>
    </div>
  );
}
