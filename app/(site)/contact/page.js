"use client";
import toast from "react-hot-toast";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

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
          {[[FiMail, "support@bechedaw.com"], [FiPhone, "+880 1700-000000"], [FiMapPin, "Chattogram, Bangladesh"]].map(([I, t]) => (
            <li key={t} className="flex items-center gap-3"><span className="grid place-items-center size-10 rounded-xl bg-primary/10 text-primary"><I /></span>{t}</li>
          ))}
        </ul>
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
