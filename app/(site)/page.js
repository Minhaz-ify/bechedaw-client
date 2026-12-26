"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { FiUserPlus, FiSearch, FiCreditCard, FiStar, FiShield, FiCheckCircle, FiLock, FiMessageCircle, FiArrowRight } from "react-icons/fi";
import { useApi } from "@/lib/hooks";
import ListingCard from "@/components/ListingCard";
import { CardSkeleton, Empty, SectionHeading } from "@/components/ui";
import { HeroSearch, ConditionGuide, PickupHubs, TrustTips, Faq } from "@/components/HomeSections";

const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.5 } };

const steps = [
  [FiUserPlus, "Create your account", "Sign up as a Buyer or apply to become a Seller."],
  [FiSearch, "List or browse", "Post a product or search verified community listings."],
  [FiCreditCard, "Pay securely", "Complete the transaction through our secure gateway."],
  [FiStar, "Receive & review", "Get your product and rate the seller."],
];
const why = [
  [FiShield, "Verified Sellers", "Every seller is approved by an admin before they can list."],
  [FiCheckCircle, "Moderated Listings", "Each listing is reviewed before it goes public."],
  [FiLock, "Secure Payments", "Server-verified payments — prices can't be tampered with."],
  [FiStar, "Community Reviews", "Real buyer ratings build seller trust scores."],
  [FiMessageCircle, "AI Shopping Assistant", "Describe what you need and get matched with real listings."],
];

export default function Home() {
  const featured = useApi("/listings?featured=true&limit=8", { auth: false });
  const cats = useApi("/categories", { auth: false });
  const reviews = useApi("/reviews/featured", { auth: false });

  return (
    <>
      {/* Hero */}
      <section className="bg-secondary text-white overflow-hidden">
        <div className="container-x grid lg:grid-cols-2 gap-10 items-center py-16 lg:py-24">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge badge-accent font-bold mb-5">Bechedaw = বেচে দাও · Sell it, Buy it</span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">Give pre-owned goods a <span className="text-accent">second life</span>.</h1>
            <p className="mt-5 text-lg text-neutral-content/75 max-w-xl">A trusted marketplace for your community — verified sellers, moderated listings, secure payments and honest reviews. No more chaotic buy-and-sell groups.</p>
            <HeroSearch />
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href="/become-seller" className="btn btn-accent btn-lg">Start Selling</Link>
              <Link href="/listings" className="btn btn-outline btn-lg text-white border-white/40 hover:bg-white hover:text-secondary">Explore Listings <FiArrowRight /></Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }} className="grid grid-cols-2 gap-4">
            {[["electronics.jpg", "Electronics"], ["furniture.jpg", "Furniture"], ["vehicles.jpg", "Vehicles"], ["fashion.jpg", "Fashion"]].map(([file, label], i) => (
              <img key={file} src={`/images/${file}`} alt={label} className={`rounded-2xl object-cover aspect-[4/3] w-full border-4 border-white/10 ${i % 2 ? "mt-6" : ""}`} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      <section className="container-x pt-20">
        <SectionHeading eyebrow="Fresh picks" title="Featured Listings" sub="Hand-picked, admin-approved products from verified sellers." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.loading ? Array.from({ length: 4 }, (_, i) => <CardSkeleton key={i} />) : featured.data?.items?.map((l) => (
            <motion.div key={l._id} {...fade} className="h-full"><ListingCard item={l} /></motion.div>
          ))}
        </div>
        {!featured.loading && !featured.data?.items?.length && <Empty title="No featured listings yet" sub="Check back soon or browse all listings." href="/listings" cta="Browse listings" />}
      </section>

      {/* How it works */}
      <section className="container-x pt-24">
        <SectionHeading eyebrow="Simple process" title="How Bechedaw.com Works" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(([I, t, d], i) => (
            <motion.div key={t} {...fade} transition={{ duration: 0.5, delay: i * 0.08 }} className="relative bg-base-100 rounded-box border border-base-300 p-6 text-center">
              <span className="absolute -top-3 left-5 badge badge-primary font-bold">Step {i + 1}</span>
              <div className="mx-auto grid place-items-center size-14 rounded-2xl bg-primary/10 text-primary mb-4"><I className="size-7" /></div>
              <h3 className="font-bold text-secondary">{t}</h3>
              <p className="text-sm text-base-content/60 mt-1">{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-x pt-24">
        <SectionHeading eyebrow="Browse by type" title="Popular Categories" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {cats.loading ? Array.from({ length: 6 }, (_, i) => <div key={i} className="skeleton aspect-square rounded-box" />) : cats.data?.slice(0, 6).map((c) => (
            <Link key={c._id} href={`/categories/${c._id}`} className="card-lift group relative block aspect-square rounded-box overflow-hidden bg-base-300">
              <img src={c.image} alt={c.name} className="size-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="font-bold leading-tight">{c.name}</p>
                <p className="text-xs opacity-80">{c.listingCount} listings</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ConditionGuide />

      {/* Why */}
      <section className="container-x pt-24">
        <SectionHeading eyebrow="Built on trust" title="Why Choose Bechedaw.com?" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {why.map(([I, t, d], i) => (
            <motion.div key={t} {...fade} transition={{ duration: 0.5, delay: i * 0.06 }} className="bg-base-100 rounded-box border border-base-300 p-5 hover:border-primary transition-colors">
              <I className="size-7 text-primary mb-3" />
              <h3 className="font-bold text-secondary">{t}</h3>
              <p className="text-sm text-base-content/60 mt-1">{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <PickupHubs />
      <TrustTips />

      {/* Testimonials */}
      {reviews.data?.length > 0 && (
        <section className="container-x pt-24">
          <SectionHeading eyebrow="Community voices" title="What Our Customers Say" />
          <div className="grid md:grid-cols-3 gap-5">
            {reviews.data.slice(0, 3).map((r) => (
              <motion.div key={r._id} {...fade} className="bg-base-100 rounded-box border border-base-300 p-6">
                <div className="rating rating-sm mb-3">{[1, 2, 3, 4, 5].map((n) => <input key={n} type="radio" className="mask mask-star-2 bg-accent" readOnly checked={n === r.rating} />)}</div>
                <p className="text-base-content/80 line-clamp-4">“{r.comment}”</p>
                <div className="flex items-center gap-3 mt-5">
                  <img src={r.reviewer?.image || `https://ui-avatars.com/api/?background=0b7a6b&color=fff&name=${encodeURIComponent(r.reviewer?.name || "B")}`} alt="" className="size-10 rounded-full" />
                  <div><p className="font-bold text-sm">{r.reviewer?.name}</p><p className="text-xs text-base-content/60 line-clamp-1">on {r.listing?.title}</p></div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      <Faq />

      {/* CTA */}
      <section className="container-x pt-24">
        <motion.div {...fade} className="rounded-box bg-primary text-primary-content p-10 md:p-14 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold">Got something you no longer need?</h2>
            <p className="opacity-90 mt-2">Turn it into cash in minutes. Apply to become a verified seller today.</p>
          </div>
          <Link href="/become-seller" className="btn btn-accent btn-lg">Start Selling</Link>
        </motion.div>
      </section>
    </>
  );
}
