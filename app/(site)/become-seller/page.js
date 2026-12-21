"use client";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import SellerApplicationForm from "@/components/SellerApplicationForm";
import { Spinner } from "@/components/ui";

export default function BecomeSeller() {
  const { data: session, isPending } = authClient.useSession();
  return (
    <div className="container-x py-12 max-w-3xl">
      <h1 className="text-4xl font-extrabold text-secondary">Become a Seller</h1>
      <p className="mt-3 text-base-content/70 mb-8">Reach buyers across your community. Submit your business details and an ID document — an admin will review and approve your account. Once approved you can create listings, manage inventory and receive secure payments.</p>
      {isPending ? <Spinner /> : !session ? (
        <div className="alert alert-info alert-soft">Please <Link href="/login" className="link font-bold">log in</Link> or <Link href="/register" className="link font-bold">register</Link> to apply.</div>
      ) : session.user.role === "admin" ? <div className="alert">Admins cannot apply as sellers.</div> : <SellerApplicationForm />}
    </div>
  );
}
