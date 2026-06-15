"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Loader2 } from "lucide-react";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export function MoralMentor() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Assalamu alaikum! I'm your Moral Mentor. Ask me about Islamic values, good habits, or anything you're learning. 🌱",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: text }]);
    setLoading(true);
    try {
      const res = await fetch("/api/ai/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.reply ?? "Sorry, try again." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Network error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-[380px] flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-brand-100/60 pb-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-md shadow-brand-600/20">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <h3 className="font-display text-sm font-bold text-brand-900">
            AI Moral Mentor
          </h3>
          <p className="text-[10px] text-gray-400">Guidance & motivation</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[10px] font-medium text-emerald-600">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto py-4 px-1">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] animate-slide-up rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
              m.role === "user"
                ? "ml-auto bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-sm shadow-brand-500/20"
                : "bg-brand-50/80 border border-brand-100/50 text-gray-700"
            }`}
          >
            {m.content}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 px-4 py-2 text-xs text-gray-400">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            thinking…
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={send} className="flex gap-2 border-t border-brand-100/60 pt-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="input"
          placeholder="Ask the mentor…"
        />
        <button
          type="submit"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-md shadow-brand-600/20 transition-all duration-300 hover:shadow-glow active:scale-95 disabled:opacity-50"
          disabled={loading}
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
