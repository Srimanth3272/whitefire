"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Sparkles, X, Send, ArrowRight } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  suggestions?: string[];
  recommendedProducts?: { name: string; slug: string; goldPurity: string; image: string; category: string }[];
}

export function DiamondAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Namaste! I am the WhiteFire AI Jewellery Assistant. Ask me about our 22K closed-setting craftsmanship, 18K open-setting pieces, 200+ nose pin designs, platinum jewellery, solitaires, diamond 4Cs, or B2B wholesale enquiries.",
      suggestions: ["22K closed setting", "Diamond 4Cs", "Nose pin range", "B2B Wholesale"],
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;
    setMessages((prev) => [...prev, { role: "user", text: clean }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer || "I can help guide you across WhiteFire's diamond collections and B2B desk.",
          suggestions: data.suggestions,
          recommendedProducts: data.recommendedProducts,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Unable to connect right now. Please reach our Chennai desk at +91 99625 72821." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-[70]">
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group flex items-center gap-2.5 rounded-full bg-gold-gradient px-4 py-3 text-xs font-semibold text-obsidian-950 shadow-gold-glow transition hover:scale-[1.03]"
        >
          <Sparkles className="h-4 w-4" />
          <span className="hidden sm:inline">AI Jewellery Assistant</span>
        </button>
      )}

      {open && (
        <div className="wf-card flex h-[500px] w-[345px] sm:w-[390px] flex-col overflow-hidden border-gold-400/35 bg-obsidian-900/98 backdrop-blur-xl shadow-luxury">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gold-400/15 bg-obsidian-850 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-gradient text-obsidian-950">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-base text-ivory leading-tight">WhiteFire AI Concierge</p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-gold-300">Approved Knowledge Base</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-ivory-dim hover:text-ivory"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 text-xs">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-gold-gradient text-obsidian-950 font-medium"
                      : "border border-gold-400/15 bg-obsidian-800 text-ivory-muted"
                  }`}
                >
                  {m.text}
                </div>

                {m.recommendedProducts && m.recommendedProducts.length > 0 && (
                  <div className="mt-2 w-full space-y-1.5">
                    {m.recommendedProducts.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl border border-gold-400/20 bg-obsidian-850 p-2 hover:border-gold-400/50 transition"
                      >
                        <img src={p.image} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-ivory">{p.name}</p>
                          <p className="text-[10px] text-gold-300">{p.goldPurity} • {p.category}</p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}

                {m.suggestions && m.suggestions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => sendMessage(s)}
                        className="rounded-full border border-gold-400/25 bg-obsidian-850 px-2.5 py-1 text-[10px] text-gold-200 hover:bg-gold-400/15"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && <p className="text-[11px] text-gold-300 animate-pulse">Consulting WhiteFire catalogue...</p>}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-gold-400/15 bg-obsidian-850 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about diamonds, purity, B2B..."
              className="wf-input py-2 text-xs"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-obsidian-950"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
