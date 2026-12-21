"use client";
import { use, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { money } from "@/lib/format";
import RoleGuard from "@/components/RoleGuard";
import { ErrorBox, Spinner } from "@/components/ui";
import { authClient } from "@/lib/auth-client";

function Checkout({ id }) {
  const { data: l, loading, error } = useApi(`/listings/${id}`);
  const { data: session } = authClient.useSession();
  const [busy, setBusy] = useState(false);

  if (loading) return <Spinner />;
  if (error) return <div className="container-x py-12"><ErrorBox message={error} /></div>;
  if (!["approved", "active"].includes(l.status)) return <div className="container-x py-12"><ErrorBox message="This listing is no longer available." /></div>;

  const pay = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    setBusy(true);
    try {
      const order = await api("/orders", { method: "POST", body: { listingId: id, shippingAddress: Object.fromEntries(fd) } });
      const { url } = await api("/payments/checkout", { method: "POST", body: { orderId: order._id } });
      toast.loading("Redirecting to secure payment…");
      window.location.href = url;
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="container-x py-10 grid lg:grid-cols-[1.3fr_1fr] gap-8">
      <form onSubmit={pay} className="bg-base-100 border border-base-300 rounded-box p-6 space-y-4">
        <h1 className="text-2xl font-extrabold text-secondary">Shipping details</h1>
        <input name="fullName" required minLength={2} defaultValue={session?.user?.name} placeholder="Full name" className="input w-full" />
        <input name="phone" required defaultValue={session?.user?.phone || ""} placeholder="Phone number" className="input w-full" />
        <input name="address" required minLength={5} defaultValue={session?.user?.address || ""} placeholder="Street address" className="input w-full" />
        <input name="city" required minLength={2} placeholder="City" className="input w-full" />
        <button className="btn btn-primary btn-lg w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : `Pay ${money(l.price)} securely`}</button>
        <p className="text-xs text-center text-base-content/50">Payments are processed by Stripe. The amount is verified on our server.</p>
      </form>
      <aside className="bg-base-100 border border-base-300 rounded-box p-6 h-fit">
        <h2 className="font-bold mb-4">Order summary</h2>
        <div className="flex gap-4"><img src={l.images?.[0]} alt="" className="size-24 rounded-xl object-cover" /><div><p className="font-bold">{l.title}</p><p className="text-sm text-base-content/60 capitalize">{l.condition} · {l.location}</p></div></div>
        <div className="divider" />
        <div className="flex justify-between font-extrabold text-lg"><span>Total</span><span className="text-primary">{money(l.price)}</span></div>
      </aside>
    </div>
  );
}

export default function CheckoutPage({ params }) {
  const { id } = use(params);
  return <RoleGuard roles={["user", "seller"]}><Checkout id={id} /></RoleGuard>;
}
