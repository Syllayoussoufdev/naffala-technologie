"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  X,
  Send,
  Sparkles,
  MessageCircle,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import { brand } from "@/styles/tokens";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Bonjour ! Je suis l'assistant IA de NAFALLA Technologie. Comment puis-je vous aider sur votre projet mobile, SaaS ou maintenance ?",
  },
];

const QUICK_PROMPTS = [
  "Estimer un projet",
  "Suivi Dev / Test / Prod",
  "Maintenance TMA",
  "Audit prototype IA",
];

export function NaffalaChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            data.reply ||
            "Je n'ai pas pu traiter votre demande. Écrivez-nous directement sur WhatsApp au +225 01 53 66 33 58.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content:
            "Connexion momentanément interrompue. Vous pouvez nous écrire directement sur WhatsApp au +225 01 53 66 33 58.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Fenêtre de chat animée */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-4 z-50 flex h-[500px] max-h-[75vh] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-brand-primary-dark/25 sm:right-5"
          >
            {/* En-tête bleu profond NAFALLA */}
            <div className="flex items-center justify-between bg-gradient-to-r from-brand-primary-dark via-brand-primary to-[#0EA5E9] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                  <Sparkles className="h-5 w-5 text-amber-300" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-bold">Assistant IA NAFALLA</p>
                  <p className="flex items-center gap-1.5 text-[11px] text-cyan-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    En ligne · Réponse instantanée
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer l'assistant"
                className="rounded-full p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Zone messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-brand-surface p-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-sm sm:text-sm ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-brand-primary text-white"
                        : "rounded-bl-sm border border-slate-200/80 bg-white text-slate-700"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-primary" />
                    <span>NAFALLA réfléchit...</span>
                  </div>
                </div>
              )}

              {/* Suggestions rapides */}
              {messages.length <= 2 && !loading && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="rounded-full border border-brand-primary/25 bg-white px-3 py-1.5 text-[11px] font-semibold text-brand-primary transition hover:bg-brand-primary hover:text-white"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Raccourcis conversion */}
            <div className="flex items-center justify-between border-t border-slate-100 bg-white px-4 py-2 text-[11px]">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 font-bold text-brand-primary hover:text-brand-accent"
              >
                <span>Demander un devis</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={brand.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#16A34A] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Passer sur WhatsApp</span>
              </a>
            </div>

            {/* Champ de saisie */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez votre question..."
                className="flex-1 rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-xs text-slate-900 focus:border-brand-primary focus:bg-white focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Envoyer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-accent text-white shadow transition hover:bg-orange-600 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bouton déclencheur Chatbot */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fermer l'assistant IA" : "Ouvrir l'assistant IA NAFALLA"}
        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary px-4 py-3 text-sm font-bold text-white shadow-xl shadow-brand-primary-dark/30 transition hover:scale-105"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <Bot className="h-5 w-5 text-cyan-300" />
        )}
        <span className="hidden sm:inline">Assistant IA</span>
      </button>
    </>
  );
}
