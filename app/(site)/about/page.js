import Link from "next/link";
import { FiShield, FiUsers, FiTrendingUp } from "react-icons/fi";

export const metadata = { title: "About Us" };

export default function About() {
  return (
    <div className="container-x py-12 max-w-4xl">
      <h1 className="text-4xl font-extrabold text-secondary">About Bechedaw.com</h1>
      <p className="mt-4 text-lg text-base-content/70">Bechedaw (বেচে দাও — “sell it”) is a community marketplace for pre-owned goods. We replaced chaotic social-media buy-and-sell groups with a verified, searchable and secure platform.</p>
      <div className="grid sm:grid-cols-3 gap-5 my-10">
        {[[FiShield, "Trust first", "Admin-approved sellers and moderated listings."], [FiUsers, "Community driven", "Real reviews and seller trust scores."], [FiTrendingUp, "Sustainable", "Every reused item is one less thing in a landfill."]].map(([I, t, d]) => (
          <div key={t} className="bg-base-100 rounded-box border border-base-300 p-6"><I className="size-7 text-primary" /><h3 className="font-bold mt-3">{t}</h3><p className="text-sm text-base-content/60 mt-1">{d}</p></div>
        ))}
      </div>
      <h2 id="terms" className="text-2xl font-extrabold text-secondary scroll-mt-24">Terms & Conditions</h2>
      <ul className="list-disc pl-5 mt-3 space-y-2 text-base-content/70">
        <li>Sellers must be approved by an administrator before listing products.</li>
        <li>All listings are moderated and may be removed if they violate our policies.</li>
        <li>Payments must be completed through the platform. Never pay outside Bechedaw.com.</li>
        <li>Reviews may only be left for delivered orders and abusive reviews will be removed.</li>
        <li>Accounts engaged in fraud may be banned without notice.</li>
      </ul>
      <Link href="/listings" className="btn btn-primary mt-8">Start exploring</Link>
    </div>
  );
}
