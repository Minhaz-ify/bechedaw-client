"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";

export default function Login() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    const fd = new FormData(e.target);
    setBusy(true);
    const { error } = await authClient.signIn.email({ email: fd.get("email"), password: fd.get("password") });
    setBusy(false);
    if (error) { setErr(error.status === 401 || error.status === 400 ? "Invalid email or password" : error.message || "Login failed"); return toast.error("Login failed"); }
    clearToken();
    toast.success("Welcome back!");
    router.push("/dashboard");
    router.refresh();
  };
  const google = () => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" });

  return (
    <div className="container-x py-14 grid place-items-center">
      <div className="w-full max-w-md bg-base-100 border border-base-300 rounded-box p-8">
        <h1 className="text-2xl font-extrabold text-secondary">Welcome back</h1>
        <p className="text-sm text-base-content/60 mb-6">Log in to your Bechedaw.com account.</p>
        {err && <div role="alert" className="alert alert-error alert-soft mb-4 text-sm">{err}</div>}
        <form onSubmit={submit} className="space-y-4">
          <input name="email" type="email" required placeholder="Email" className="input w-full" />
          <input name="password" type="password" required placeholder="Password" className="input w-full" />
          <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : "Login"}</button>
        </form>
        <div className="divider text-xs">OR</div>
        <button onClick={google} className="btn btn-outline w-full"><FcGoogle className="size-5" /> Continue with Google</button>
        <p className="text-sm text-center mt-6">New here? <Link href="/register" className="link link-primary font-semibold">Create an account</Link></p>
      </div>
    </div>
  );
}
