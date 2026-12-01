"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { brand } from "@/styles/tokens";
import { NaffalaChatbot } from "./NaffalaChatbot";

export function FloatingContact() {
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowWhatsApp(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5 sm:right-5">
      <NaffalaChatbot />

      <AnimatePresence>
        {showWhatsApp && (
          <motion.a
            key="floating-whatsapp"
            href={brand.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discuter avec NAFALLA sur WhatsApp"
            initial={{ opacity: 0, y: 20, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="group inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-900/25 transition hover:scale-105 hover:bg-[#1ebe5d]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
