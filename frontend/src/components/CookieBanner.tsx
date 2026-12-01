"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, ShieldCheck, SlidersHorizontal } from "lucide-react";

const STORAGE_KEY = "naffala_cookie_consent_v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 800);
        return () => clearTimeout(timer);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function saveConsent(prefs: { essential: boolean; analytics: boolean }) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...prefs, date: new Date().toISOString() })
      );
    } catch {
      // ignore
    }
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-label="Gestion des cookies"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-50 max-w-md rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-2xl shadow-brand-primary-dark/20 backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-auto"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
              <Cookie className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <h2 className="text-sm font-extrabold text-brand-primary-dark">
                Respect de votre vie privée
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                NAFALLA utilise des cookies essentiels et de mesure d&apos;audience
                conformément à la loi ivoirienne n° 2013-450.{" "}
                <Link
                  href="/confidentialite"
                  className="font-semibold text-brand-primary underline"
                >
                  En savoir plus
                </Link>
              </p>
            </div>
          </div>

          {showDetails && (
            <div className="mt-4 space-y-2.5 rounded-2xl bg-brand-surface p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-semibold text-brand-primary-dark">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Cookies essentiels
                </span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  Toujours actifs
                </span>
              </div>
              <label className="flex cursor-pointer items-center justify-between gap-2">
                <span className="font-semibold text-slate-700">
                  Mesure d&apos;audience anonyme
                </span>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary"
                />
              </label>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => saveConsent({ essential: true, analytics: true })}
              className="flex-1 rounded-full bg-gradient-to-r from-brand-primary to-[#0EA5E9] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
            >
              Tout accepter
            </button>
            <button
              type="button"
              onClick={() =>
                saveConsent({
                  essential: true,
                  analytics: showDetails ? analytics : false,
                })
              }
              className="rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
            >
              {showDetails ? "Enregistrer" : "Refuser"}
            </button>
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              aria-label="Personnaliser les cookies"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100"
              title="Personnaliser"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
