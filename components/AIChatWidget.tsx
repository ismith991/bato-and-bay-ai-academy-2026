"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, Loader2, Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content: "Hey there! 👋 I'm the Bato & Bay AI Assistant. Ask me about our bootcamp, syllabus, pricing, or anything else!",
};

const FALLBACKS = [
  "Great question! Our 8-week bootcamp is all about practical AI skills — by the end, you'll have built 8 real projects that prove you can ship. The Early Bird at $219 CAD is the best deal since it's limited to our first cohort! 🚀",
  "What's exciting is we don't just teach theory — you actually build things. Chatbots, computer vision apps, autonomous AI agents, deployed web apps. Your portfolio will speak for itself! 💻",
  "We're officially registered in Canada 🇨🇦 and accept payments via Stripe with flexible installment options. Our small cohort means you get real attention from instructors.",
  "The cool part? With Ollama, you learn to run powerful AI models on your own laptop for free — no API bills, no rate limits, complete privacy. That's the kind of practical knowledge companies are desperate for! ⚡",
  "A lot of students love that we cover OpenClaw AI Agents — it's the open-source tool letting you build 24/7 autonomous agents for WhatsApp, email, browser automation, and more. It's a game-changer! 🤖",
];

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages((p) => [...p, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = [...messages, userMsg]
        .filter((m) => m.id !== "welcome")
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!res.ok) throw new Error("API error");

      const data = await res.json();
      setMessages((p) => [
        ...p,
        { id: (Date.now() + 1).toString(), role: "assistant", content: data.content },
      ]);
    } catch {
      setMessages((p) => [
        ...p,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Toggle */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-neon-red to-neon-blue flex items-center justify-center shadow-lg shadow-neon-blue/30 hover:scale-110 transition-transform"
      >
        {open ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
      </motion.button>

      {!open && (
        <div className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-neon-blue/30 animate-ping pointer-events-none" />
      )}

      {/* Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-[370px] h-[480px] max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden flex flex-col border border-gray-700/50"
            style={{
              background: "linear-gradient(135deg, rgba(10,10,15,0.95), rgba(13,13,20,0.95))",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-700/50 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-neon-red to-neon-blue flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white text-sm">Bato &amp; Bay AI</h3>
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                  Online
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user"
                      ? "bg-gradient-to-r from-neon-red/80 to-neon-blue/80 text-white"
                      : "bg-gray-800/60 text-gray-200 border border-gray-700/30"
                      }`}
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-800/60 border border-gray-700/30 rounded-2xl px-3.5 py-2.5 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-neon-blue animate-spin" />
                    <span className="text-xs text-gray-400">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-700/50">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                  placeholder="Ask about the bootcamp..."
                  className="flex-1 bg-gray-800/40 border border-gray-600/50 rounded-full px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/60 transition-colors"
                />
                <button
                  onClick={send}
                  disabled={!input.trim() || loading}
                  className="w-9 h-9 rounded-full bg-gradient-to-r from-neon-red to-neon-blue flex items-center justify-center disabled:opacity-40 hover:scale-105 transition-transform"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
              <p className="text-[10px] text-gray-600 text-center mt-1.5 flex items-center justify-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                Powered by GLM-4-Flash
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
