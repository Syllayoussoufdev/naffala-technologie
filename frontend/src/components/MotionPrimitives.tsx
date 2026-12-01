"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitBranch,
  FlaskConical,
  Rocket,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { brand } from "@/styles/tokens";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroWarmBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-white"
    >
      {/* Image chaleureuse en arrière-plan ancrée à droite avec animation douce (Ken Burns) */}
      <motion.div
        animate={{ scale: [1, 1.045, 1], x: [0, -8, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-y-0 right-0 w-full sm:w-[78%] lg:w-[68%]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={brand.images.heroExecutive}
          alt=""
          className="h-full w-full object-cover object-[75%_15%] sm:object-[65%_15%]"
        />
      </motion.div>

      {/* Dégradé blanc/glacé gauche → transparent à droite pour une lisibilité parfaite du texte et du CTA */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 via-[48%] to-white/20 sm:via-white/85 sm:via-[46%] sm:to-transparent lg:via-white/95 lg:via-[44%] lg:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-white/30 sm:from-white/40 sm:to-transparent" />

      {/* Vrai logo monogramme NAFALLA (PNG transparent) flottant au centre du Hero */}
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.22, 0.34, 0.22] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[43%] top-6 hidden lg:block"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={brand.logos.iconColor}
          alt=""
          className="h-28 w-auto object-contain drop-shadow-sm"
        />
      </motion.div>

      {/* Courbe orange chaleureuse coin haut-droit (Brand Board) */}
      <motion.div
        animate={{ scale: [1, 1.06, 1], y: [0, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-bl from-brand-accent to-orange-500 opacity-90 sm:h-48 sm:w-48"
      />
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.09 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.55, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const TRACKER_TABS = [
  {
    id: "dev",
    label: "Dev",
    fullName: "Développement actif",
    icon: GitBranch,
    badge: "Sprint 3 · En cours",
    progress: 78,
    accent: "from-brand-primary to-brand-secondary",
    tasks: [
      { label: "Module Paiement Wave & Mobile Money", done: true },
      { label: "Tableau de bord suivi ventes PME", done: true },
      { label: "Notifications WhatsApp automatisées", done: false },
    ],
  },
  {
    id: "test",
    label: "Test",
    fullName: "Validation Client (Staging)",
    icon: FlaskConical,
    badge: "Prêt pour recette",
    progress: 94,
    accent: "from-brand-secondary to-emerald-400",
    tasks: [
      { label: "Parcours commande mobile 4G", done: true },
      { label: "Tests sécurité & rôles utilisateurs", done: true },
      { label: "Validation finale équipe client", done: false },
    ],
  },
  {
    id: "prod",
    label: "Prod",
    fullName: "Production & TMA",
    icon: Rocket,
    badge: "En ligne · 99,9 %",
    progress: 100,
    accent: "from-brand-accent to-amber-400",
    tasks: [
      { label: "Déploiement HTTPS & sauvegardes auto", done: true },
      { label: "Monitoring temps réel & alertes", done: true },
      { label: "Maintenance contractualisée active", done: true },
    ],
  },
];

export function HeroTrackerMockup() {
  const [activeId, setActiveId] = useState("dev");
  const active = TRACKER_TABS.find((t) => t.id === activeId) || TRACKER_TABS[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateY: -8 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative mx-auto w-full max-w-lg"
    >
      {/* Halo lumineux derrière la carte 3D */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-tr from-brand-primary/30 via-brand-secondary/20 to-brand-accent/30 blur-2xl"
      />

      {/* Badge flottant haut-gauche */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-3 -top-5 z-20 hidden items-center gap-2 rounded-2xl border border-white/60 bg-white/95 px-3.5 py-2 shadow-xl backdrop-blur sm:flex"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
          <Sparkles className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[11px] font-bold text-slate-900">Suivi NAFALLA</p>
          <p className="text-[10px] text-slate-500">Visibilité temps réel</p>
        </div>
      </motion.div>

      {/* Carte Device Sombre façon Portfolio */}
      <motion.div
        whileHover={{ y: -4, rotateX: 1.5, rotateY: -1.5 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="relative overflow-hidden rounded-[28px] border border-slate-700/70 bg-gradient-to-br from-[#0B162E] via-[#0F1E3F] to-[#070D1A] p-5 text-white shadow-2xl sm:p-6"
      >
        {/* Barre supérieure façon macOS / app */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
            <span className="ml-2 text-xs font-semibold tracking-wide text-slate-300">
              tracker.naffala.ci
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        {/* Sélecteur interactif Dev / Test / Prod */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-white/5 p-1.5">
          {TRACKER_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`relative flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition ${
                  isSelected
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="trackerTabPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r ${tab.accent} shadow-md`}
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Contenu animé de l'environnement actif */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Environnement actif</p>
                <p className="text-base font-bold text-white">{active.fullName}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-cyan-300">
                {active.badge}
              </span>
            </div>

            {/* Barre de progression animée */}
            <div className="mt-4">
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="text-slate-400">Avancement jalon</span>
                <span className="font-bold text-white">{active.progress} %</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${active.progress}%` }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className={`h-full rounded-full bg-gradient-to-r ${active.accent}`}
                />
              </div>
            </div>

            {/* Liste des livrables */}
            <div className="mt-4 space-y-2.5">
              {active.tasks.map((t) => (
                <div
                  key={t.label}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs"
                >
                  <span className="flex items-center gap-2.5 text-slate-200">
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        t.done ? "text-emerald-400" : "text-slate-500"
                      }`}
                    />
                    <span>{t.label}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      t.done
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-brand-accent/20 text-orange-300"
                    }`}
                  >
                    {t.done ? "Validé" : "En cours"}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Mini footer stats */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
            <ShieldCheck className="h-4 w-4 text-brand-secondary" />
            <div className="leading-tight">
              <p className="text-[11px] font-bold text-white">Budget maîtrisé</p>
              <p className="text-[10px] text-slate-400">0 dépassement</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
            <Activity className="h-4 w-4 text-brand-accent" />
            <div className="leading-tight">
              <p className="text-[11px] font-bold text-white">TMA active</p>
              <p className="text-[10px] text-slate-400">Coût prévisible</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Badge flottant bas-droit */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-4 -right-2 z-20 hidden items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-xl sm:flex"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#25D366]" />
        <p className="text-xs font-bold text-slate-900">
          Alertes WhatsApp <span className="font-normal text-slate-500">&lt; 2 min</span>
        </p>
      </motion.div>
    </motion.div>
  );
}

export function TechMarquee() {
  const items = [...brand.techStack, ...brand.techStack];
  return (
    <div className="relative overflow-hidden border-y border-slate-200/80 bg-white py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
      <div className="animate-marquee flex items-center gap-3">
        {items.map((tech, idx) => (
          <span
            key={`${tech}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export function FaqAccordion({
  items,
}: {
  items: Array<{ q: string; a: string }>;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-2xl border transition ${
              isOpen
                ? "border-brand-primary/30 bg-white shadow-md"
                : "border-slate-200 bg-white/80 hover:border-slate-300"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="text-sm font-bold text-slate-900 sm:text-base">
                {item.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-primary transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  <div className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
