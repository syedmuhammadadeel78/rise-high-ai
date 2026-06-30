"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { assistantTopics } from "@/data/assistant";
import { siteConfig } from "@/data/site";

type Message = { from: "assistant" | "user"; text: string };

export function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "assistant",
      text: "Hi, I’m RISE AI. I can help you explore what automation could do for your business."
    }
  ]);

  function answer(question: string) {
    const normalized = question.toLowerCase();
    const topic = assistantTopics.find((item) =>
      item.keywords.some((keyword) => normalized.includes(keyword))
    );
    return (
      topic?.answer ??
      "I can help with automation ideas, our process, integrations, or booking a consultation. Choose a topic below to get started."
    );
  }

  function ask(question: string) {
    const value = question.trim();
    if (!value) return;
    setMessages((current) => [
      ...current,
      { from: "user", text: value },
      { from: "assistant", text: answer(value) }
    ]);
    setInput("");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    ask(input);
  }

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.aside
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            className="fixed bottom-24 right-4 z-[70] flex h-[min(560px,calc(100vh-8rem))] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b0d0c]/95 shadow-2xl backdrop-blur-2xl sm:right-6"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles size={17} />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold">RISE AI</p>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-white/35">Local assistant · V1</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close assistant" className="grid h-9 w-9 place-items-center rounded-full text-white/40 hover:bg-white/5 hover:text-white">
                <X size={17} />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.from}-${index}`}
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-5 ${
                    message.from === "user"
                      ? "ml-auto bg-primary text-black"
                      : "border border-white/[0.08] bg-white/[0.04] text-white/65"
                  }`}
                >
                  {message.text}
                </div>
              ))}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {assistantTopics.map((topic) => (
                  <button key={topic.label} onClick={() => ask(topic.label)} className="rounded-full border border-white/[0.08] px-2.5 py-1.5 text-[10px] text-white/45 transition hover:border-primary/30 hover:text-white">
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>
            <form onSubmit={submit} className="flex gap-2 border-t border-white/[0.08] p-3">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about automation..."
                className="min-w-0 flex-1 rounded-full border border-white/[0.08] bg-white/[0.035] px-4 text-xs text-white outline-none placeholder:text-white/25 focus:border-primary/40"
              />
              <button className="grid h-10 w-10 place-items-center rounded-full bg-primary text-black" aria-label="Send message">
                <Send size={15} />
              </button>
            </form>
            <a className="bg-white/[0.025] py-2 text-center text-[10px] text-white/35 hover:text-primary" href={siteConfig.consultation} target="_blank" rel="noreferrer">
              Book a free consultation
            </a>
          </motion.aside>
        ) : null}
      </AnimatePresence>
      <button
        onClick={() => setOpen((value) => !value)}
        className="fixed bottom-5 right-4 z-[70] flex h-14 items-center gap-2 rounded-full border border-primary/30 bg-[#0b1711] px-4 text-primary shadow-[0_0_40px_rgba(25,195,125,.18)] transition hover:-translate-y-1 sm:right-6"
        aria-label="Open RISE AI assistant"
        aria-expanded={open}
      >
        <Bot size={19} />
        <span className="font-display text-xs font-semibold">RISE AI</span>
      </button>
    </>
  );
}
