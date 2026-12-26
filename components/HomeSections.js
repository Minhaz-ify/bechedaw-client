"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { FiSearch, FiMapPin, FiCheckCircle, FiAlertTriangle, FiUsers, FiLock, FiEye, FiChevronDown } from "react-icons/fi";
import { SectionHeading } from "./ui";

const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.5 } };

export const CITIES = ["Dhaka", "Chattogram", "Sylhet", "Rajshahi", "Khulna"];
const QUICK = ["iPhone", "Laptop", "Desk", "Camera", "Books"];

/** Hero search: keyword + city → /listings?search=&location= */
export function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const go = (search = q) => {
    const p = new URLSearchParams();
    if (search.trim()) p.set("search", search.trim());
    if (city) p.set("location", city);
    router.push(`/listings${p.toString() ? `?${p}` : ""}`);
  };
  return (
    <div className="mt-8 max-w-xl">
      <form onSubmit={(e) => { e.preventDefault(); go(); }} className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-lg">
        <label className="input input-ghost flex-1 text-base-content focus-within:outline-none">
          <FiSearch className="text-base-content/50" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search iPhone, desk, camera…" aria-label="Search listings" />
        </label>
        <div className="relative sm:w-44">
          <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50 pointer-events-none" />
          <select className="w-full h-12 appearance-none bg-transparent rounded-lg pl-9 pr-8 text-base-content outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-primary" value={city} onChange={(e) => setCity(e.target.value)} aria-label="City">
            <option value="">All cities</option>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 pointer-events-none" />
        </div>
        <button className="btn btn-primary">Search</button>
      </form>
      <div className="flex flex-wrap items-center gap-2 mt-3 text-sm">
        <span className="text-neutral-content/60">Try:</span>
        {QUICK.map((k) => (
          <button key={k} type="button" onClick={() => go(k)} className="badge badge-outline border-white/30 text-white hover:bg-white hover:text-secondary cursor-pointer py-3">{k}</button>
        ))}
      </div>
    </div>
  );
}

const grades = [
  ["new", "New", "Unused, or sealed with original box and parts.", "badge-success"],
  ["like-new", "Like new", "Barely used, clean finish, no functional flaws.", "badge-info"],
  ["refurbished", "Refurbished", "Tested, serviced and restored for daily use.", "badge-warning"],
  ["used", "Used", "Honest wear at the lowest local price.", "badge-neutral"],
];
export function ConditionGuide() {
  return (
    <section className="container-x pt-24">
      <SectionHeading eyebrow="Know what you're buying" title="Condition guide" sub="Every listing carries one of these tags. Tap a grade to see matching items." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {grades.map(([v, t, d, b], i) => (
          <motion.div key={v} {...fade} transition={{ duration: 0.5, delay: i * 0.06 }} className="h-full">
            <Link href={`/listings?condition=${v}`} className="card-lift block h-full bg-base-100 rounded-box border border-base-300 p-5">
              <span className={`badge badge-soft font-bold ${b}`}>{t}</span>
              <p className="text-sm text-base-content/70 mt-3">{d}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function PickupHubs() {
  return (
    <section className="container-x pt-24">
      <SectionHeading eyebrow="Local first" title="Shop by city" sub="Find items near you and meet or arrange delivery locally." />
      <div className="flex flex-wrap justify-center gap-3">
        {CITIES.map((c) => (
          <Link key={c} href={`/listings?location=${encodeURIComponent(c)}`} className="btn btn-outline rounded-full border-base-300 bg-base-100 hover:btn-primary">
            <FiMapPin /> {c}
          </Link>
        ))}
      </div>
    </section>
  );
}

const tips = [
  [FiEye, "Check before you confirm", "Inspect condition, specs and accessories before marking an order delivered."],
  [FiLock, "Pay only through Bechedaw", "Checkout totals are verified on our server. Never pay outside the platform."],
  [FiUsers, "Meet in busy public places", "Choose well-lit, daytime spots if you meet in person."],
  [FiAlertTriangle, "Never share codes or PINs", "Bechedaw will never ask for card details, OTPs or PIN codes."],
];
export function TrustTips() {
  return (
    <section className="container-x pt-24">
      <SectionHeading eyebrow="Stay safe" title="Trade with peace of mind" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {tips.map(([I, t, d], i) => (
          <motion.div key={t} {...fade} transition={{ duration: 0.5, delay: i * 0.06 }} className="bg-base-100 rounded-box border border-base-300 p-5">
            <I className="size-7 text-primary mb-3" />
            <h3 className="font-bold text-secondary">{t}</h3>
            <p className="text-sm text-base-content/60 mt-1">{d}</p>
          </motion.div>
        ))}
      </div>
      <p className="text-center text-sm text-base-content/60 mt-6">
        Spotted something suspicious? <Link href="/contact" className="link link-primary font-semibold">Contact us</Link>
      </p>
    </section>
  );
}

const faqs = [
  ["How does seller verification work?", "Anyone can apply from the Become a Seller page. An admin reviews each application, and only approved sellers can create listings."],
  ["Are payments protected?", "Yes. Payments go through Stripe Checkout and the order total is verified on our server, so prices can't be altered in the browser. Duplicate payments are blocked."],
  ["Who approves listings?", "Every new listing is reviewed by an admin first. It appears publicly only after it is approved."],
  ["Can I leave a review?", "Yes. Once an order is marked delivered you can leave one review for that order, which feeds the seller's rating."],
  ["What if something goes wrong with an order?", "Contact us from the Contact page. Admins can review the order and issue refunds where appropriate."],
];
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="container-x pt-24">
      <SectionHeading eyebrow="Quick answers" title="Frequently asked questions" />
      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map(([q, a], i) => (
          <div key={q} className="bg-base-100 rounded-box border border-base-300">
            <button className="w-full flex items-center justify-between gap-3 text-left p-4 font-semibold text-secondary" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {q}
              <FiChevronDown className={`shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="px-4 pb-4 text-sm text-base-content/70">{a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
