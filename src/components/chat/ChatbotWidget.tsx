"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { createWelcomeMessage, sendMessage } from "@/services/chat/chat.service";
import type { ChatMessage } from "@/services/chat/types";
import { quickReplies } from "@/data/chatbot";
import { springLuxury } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([createWelcomeMessage()]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const push = (msg: ChatMessage) => setMessages((m) => [...m, msg]);

  const reply = async (text: string) => {
    push({
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    });
    setTyping(true);
    // OPENAI CHATBOT INTEGRATION GOES HERE — replace sendMessage with /api/chat stream
    const res = await sendMessage({
      sessionId: "prototype",
      message: text,
    });
    setTyping(false);
    push(res.message);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={springLuxury}
            className="fixed bottom-24 right-4 z-40 flex h-[min(480px,72dvh)] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[2rem] border border-matte-black/[0.08] bg-ivory shadow-[0_24px_80px_-16px_rgba(28,28,28,0.18)] md:right-8"
            role="dialog"
            aria-label="Seven Essence concierge"
          >
            <header className="flex items-center justify-between border-b border-matte-black/8 px-5 py-4">
              <div>
                <p className="font-serif text-lg">Concierge</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-sage">Preview</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close">
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    msg.role === "assistant"
                      ? "bg-greige/80 text-matte-black"
                      : "ml-auto bg-matte-black text-ivory"
                  )}
                >
                  {msg.content}
                </div>
              ))}
              {typing && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>

            <div className="border-t border-matte-black/8 p-4">
              <div className="mb-3 flex flex-wrap gap-2">
                {quickReplies.map((qr) => (
                  <button
                    key={qr.id}
                    type="button"
                    onClick={() => reply(qr.label)}
                    className="rounded-full border border-matte-black/10 px-3 py-1.5 text-xs text-matte-black/65 transition-luxury hover:border-camel hover:text-camel"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!input.trim()) return;
                  const t = input.trim();
                  setInput("");
                  reply(t);
                }}
                className="flex gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything…"
                  className="flex-1 rounded-full border border-matte-black/12 bg-ivory px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sage/30"
                />
                <button
                  type="submit"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-matte-black text-ivory active:scale-[0.98]"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        transition={springLuxury}
        className="fixed bottom-6 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-matte-black text-ivory shadow-[0_12px_40px_rgba(169,110,79,0.3)] md:right-8"
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={1.5} />
        ) : (
          <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
        )}
      </motion.button>
    </>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-1 rounded-2xl bg-greige/80 px-4 py-3 w-fit">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-camel/60"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}
