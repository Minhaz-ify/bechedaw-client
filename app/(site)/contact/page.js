"use client";
import toast from "react-hot-toast";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { FiCode, FiGlobe, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

export default function Contact() {
  const submit = (e) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
    e.target.reset();
  };
  return (
    <div className="container-x py-12 grid lg:grid-cols-2 gap-10">
      <div>
        <h1 className="text-4xl font-extrabold text-secondary">Contact Us</h1>
        <p className="mt-3 text-base-content/70">Questions about an order, a listing or becoming a seller? Send us a message.</p>
        <ul className="mt-8 space-y-4">
          <li className="flex items-center gap-3"><span className="grid place-items-center size-10 rounded-xl bg-primary/10 text-primary"><FiMail /></span><a href="mailto:minhajabc23@gmail.com" className="hover:text-primary">minhajabc23@gmail.com</a></li>
          <li className="flex items-center gap-3"><span className="grid place-items-center size-10 rounded-xl bg-primary/10 text-primary"><FiPhone /></span><a href="tel:+8801885221084" className="hover:text-primary">+880 1885-221084</a></li>
          <li className="flex items-center gap-3"><span className="grid place-items-center size-10 rounded-xl bg-primary/10 text-primary"><FiMapPin /></span>Chattogram, Bangladesh</li>
        </ul>
        <div className="flex flex-wrap gap-3 mt-8">
          {[
            [FaGithub, "https://github.com/Minhaz-ify", "GitHub"],
            [FaLinkedinIn, "https://linkedin.com/in/minhazify", "LinkedIn"],
            [FiCode, "https://leetcode.com/u/Minhazify0/", "LeetCode"],
            [FaWhatsapp, "https://wa.me/8801885221084", "WhatsApp"],
            [FiGlobe, "https://minhaz-portfolio-mu.vercel.app/", "Portfolio"],
          ].map(([I, href, label]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="btn btn-sm btn-outline gap-2">
              <I /> {label}
            </a>
          ))}
        </div>
      </div>
      <form onSubmit={submit} className="bg-base-100 border border-base-300 rounded-box p-6 space-y-4">
        <input required minLength={2} className="input w-full" placeholder="Your name" />
        <input required type="email" className="input w-full" placeholder="Email address" />
        <textarea required minLength={10} rows={5} className="textarea w-full" placeholder="How can we help?" />
        <button className="btn btn-primary w-full">Send message</button>
      </form>
    </div>
  );
}
