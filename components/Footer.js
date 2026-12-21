"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { FaXTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { Logo } from "./ui";

export default function Footer() {
  const subscribe = (e) => {
    e.preventDefault();
    toast.success("Thanks for subscribing!");
    e.target.reset();
  };
  return (
    <footer className="bg-secondary text-neutral-content mt-20">
      <div className="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/"><Logo light /></Link>
          <p className="mt-4 text-sm text-neutral-content/70">A trusted community marketplace to buy and sell pre-owned goods with verified sellers and secure payments.</p>
          <div className="flex gap-3 mt-5">
            {[FaXTwitter, FaFacebookF, FaInstagram, FaLinkedinIn].map((I, i) => (
              <a key={i} href="#" aria-label="social link" className="btn btn-circle btn-sm btn-ghost border border-white/20 hover:bg-primary"><I /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-neutral-content/70">
            {[["/", "Home"], ["/listings", "Browse Listings"], ["/categories", "Categories"], ["/become-seller", "Become a Seller"]].map(([h, l]) => (
              <li key={h}><Link className="hover:text-accent" href={h}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-neutral-content/70">
            <li><Link className="hover:text-accent" href="/about">About Us</Link></li>
            <li><Link className="hover:text-accent" href="/contact">Contact</Link></li>
            <li><Link className="hover:text-accent" href="/about#terms">Terms & Conditions</Link></li>
          </ul>
          <ul className="space-y-2 text-sm text-neutral-content/70 mt-5">
            <li className="flex items-center gap-2"><FiMail /> support@bechedaw.com</li>
            <li className="flex items-center gap-2"><FiPhone /> +880 1700-000000</li>
            <li className="flex items-center gap-2"><FiMapPin /> Chattogram, Bangladesh</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Newsletter</h4>
          <p className="text-sm text-neutral-content/70 mb-3">Get the best new listings in your inbox.</p>
          <form onSubmit={subscribe} className="join w-full">
            <input type="email" required placeholder="Your email" className="input join-item w-full text-base-content" />
            <button className="btn btn-accent join-item">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-neutral-content/60">© {new Date().getFullYear()} Bechedaw.com. All rights reserved.</div>
    </footer>
  );
}
