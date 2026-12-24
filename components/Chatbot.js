"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiX, FiSend } from "react-icons/fi";
import { api } from "@/lib/api";
import { money } from "@/lib/format";

const SUGGESTIONS = ["I need a used phone under 30,000 BDT", "How does payment work?", "How do I become a seller?"];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([{ role: "assistant", content: "Hi! I'm Bechedaw Assistant. Tell me what you're looking for or ask me how buying and selling works.", listings: [] }]);
  const listRef = useRef(null);
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, loading, open]);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const next = [...msgs, { role: "user", content }];
    setMsgs(next);
    setInput("");
    setLoading(true);
    try {
      const data = await api("/ai/chat", { method: "POST", auth: false, body: { messages: next.map(({ role, content }) => ({ role, content })) } });
      setMsgs([...next, { role: "assistant", content: data.reply, listings: data.listings }]);
    } catch (e) {
      setMsgs([...next, { role: "assistant", content: `Sorry, ${e.message}`, listings: [], error: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(!open)} aria-label="Open assistant" className="fixed bottom-5 right-5 z-50 btn btn-primary btn-circle size-14 shadow-xl">
        {open ? <FiX className="size-6" /> : <FiMessageCircle className="size-6" />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-4 left-4 sm:left-auto sm:w-96 z-50 h-[32rem] max-h-[75vh] bg-base-100 rounded-box shadow-2xl border border-base-300 flex flex-col overflow-hidden">
          <div className="bg-primary text-primary-content px-4 py-3">
            <b>Bechedaw Assistant</b>
            <p className="text-xs opacity-80">Finds real listings & answers your questions</p>
          </div>
          <div ref={listRef} className="flex-1 overflow-y-auto p-3 space-y-3 bg-base-200">
            {msgs.map((m, i) => (
              <div key={i} className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}>
                <div className={`chat-bubble text-sm whitespace-pre-wrap ${m.role === "user" ? "chat-bubble-primary" : m.error ? "chat-bubble-error" : "bg-base-100 text-base-content"}`}>{m.content}</div>
                {m.listings?.length > 0 && (
                  <div className="mt-2 space-y-2 w-full">
                    {m.listings.map((l) => (
                      <Link key={l._id} href={`/listings/${l._id}`} onClick={() => setOpen(false)} className="flex gap-3 bg-base-100 rounded-xl p-2 border border-base-300 hover:border-primary">
                        <img src={l.image} alt="" className="size-14 rounded-lg object-cover" />
                        <div className="min-w-0">
                          <p className="font-semibold text-sm truncate">{l.title}</p>
                          <p className="text-primary font-bold text-sm">{money(l.price)}</p>
                          <p className="text-xs text-base-content/60 capitalize">{l.condition} · {l.location}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && <div className="chat chat-start"><div className="chat-bubble bg-base-100"><span className="loading loading-dots loading-sm" /></div></div>}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="btn btn-xs btn-outline btn-primary h-auto py-1 text-left whitespace-normal">{s}</button>
                ))}
              </div>
            )}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="p-3 border-t border-base-300 join w-full">
            <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} className="input join-item w-full" placeholder="Ask anything…" />
            <button className="btn btn-primary join-item" disabled={loading} aria-label="Send"><FiSend /></button>
          </form>
        </div>
      )}
    </>
  );
}
