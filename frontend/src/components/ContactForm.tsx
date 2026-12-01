"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, Send, Loader2 } from "lucide-react";
import { Button } from "./ui";

const DRAFT_KEY = "naffala_contact_draft_v2";

const SERVICES_OPTIONS = [
  "Applications Mobiles sur Mesure",
  "Développement de SaaS & Logiciels sur Mesure",
  "Maintenance & Évolution Applicative (TMA)",
  "Audit, Sécurisation & Finalisation de Projets",
  "Autre projet digital / Appel d'offres",
];

interface FormState {
  nom: string;
  contact: string;
  service: string;
  message: string;
  consentement: boolean;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  nom: "",
  contact: "",
  service: "",
  message: "",
  consentement: false,
  website: "",
};

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    service: defaultService,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [webhookStatus, setWebhookStatus] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<FormState>;
        setForm((prev) => ({
          ...prev,
          ...parsed,
          service: defaultService || parsed.service || "",
        }));
      }
    } catch {
      // ignore
    }
  }, [defaultService]);

  function validateClient(): boolean {
    const nextErrors: Record<string, string> = {};
    if (form.nom.trim().length < 2) {
      nextErrors.nom = "Veuillez indiquer votre nom complet (au moins 2 caractères).";
    }
    if (form.contact.trim().length < 6) {
      nextErrors.contact = "Veuillez saisir un numéro de téléphone ou une adresse email valide.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Décrivez brièvement votre projet ou besoin (au moins 10 caractères).";
    }
    if (!form.consentement) {
      nextErrors.consentement =
        "Votre consentement est requis pour traiter votre demande.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateClient()) return;

    setStatus("loading");
    setServerMsg("");
    setWebhookStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
        setStatus("error");
        setServerMsg(
          data.error ||
            "Une erreur temporaire est survenue. Vos informations ont été conservées pour réessayer."
        );
        return;
      }

      localStorage.removeItem(DRAFT_KEY);
      setStatus("success");
      setServerMsg(
        data.message ||
          "Merci ! Votre demande a bien été transmise à l'équipe NAFALLA."
      );
      setWebhookStatus(data.pipeline || null);
      setForm({ ...INITIAL_STATE });
      setErrors({});
    } catch {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
      setStatus("error");
      setServerMsg(
        "Impossible de joindre le serveur pour le moment. Votre message est sauvegardé localement, vous pouvez réessayer dans quelques secondes."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-brand border border-emerald-200 bg-emerald-50 p-6 text-emerald-950"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
          <div>
            <h3 className="text-lg font-bold">Demande envoyée avec succès</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
              {serverMsg}
            </p>
            {webhookStatus && (
              <p className="mt-2 text-xs text-emerald-700">
                Statut automatisation n8n : {webhookStatus}
              </p>
            )}
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setStatus("idle")}
            >
              Envoyer une autre demande
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Site web</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-brand border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p>{serverMsg}</p>
        </div>
      )}

      <div>
        <label htmlFor="nom" className="block text-sm font-semibold text-brand-primary-dark">
          Nom et prénom / Entreprise <span className="text-red-600">*</span>
        </label>
        <input
          id="nom"
          name="nom"
          type="text"
          required
          placeholder="Ex. Sarah Koné — Directrice Générale"
          value={form.nom}
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
          className="mt-1.5 w-full rounded-brand border border-slate-300 bg-white px-4 py-2.5 text-sm text-brand-text shadow-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
        />
        {errors.nom && <p className="mt-1 text-xs text-red-600">{errors.nom}</p>}
      </div>

      <div>
        <label htmlFor="contact" className="block text-sm font-semibold text-brand-primary-dark">
          Téléphone ou Email professionnel <span className="text-red-600">*</span>
        </label>
        <input
          id="contact"
          name="contact"
          type="text"
          required
          placeholder="Ex. +225 07 00 00 00 00 ou nom@entreprise.ci"
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
          className="mt-1.5 w-full rounded-brand border border-slate-300 bg-white px-4 py-2.5 text-sm text-brand-text shadow-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
        />
        {errors.contact && (
          <p className="mt-1 text-xs text-red-600">{errors.contact}</p>
        )}
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-semibold text-brand-primary-dark">
          Type de besoin
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="mt-1.5 w-full rounded-brand border border-slate-300 bg-white px-4 py-2.5 text-sm text-brand-text shadow-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
        >
          <option value="">Sélectionner un service (optionnel)</option>
          {SERVICES_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-brand-primary-dark">
          Votre projet ou besoin <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Décrivez votre objectif (application mobile, SaaS, maintenance, reprise de prototype), vos délais souhaités..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5 w-full rounded-brand border border-slate-300 bg-white px-4 py-2.5 text-sm text-brand-text shadow-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-brand-muted">
          <input
            type="checkbox"
            checked={form.consentement}
            onChange={(e) => setForm({ ...form, consentement: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary"
          />
          <span>
            J&apos;accepte que mes informations soient traitées par NAFALLA
            Technologie conformément à la loi ivoirienne n° 2013-450 et à la{" "}
            <Link
              href="/confidentialite"
              className="font-semibold text-brand-primary underline"
            >
              politique de confidentialité
            </Link>
            . <span className="text-red-600">*</span>
          </span>
        </label>
        {errors.consentement && (
          <p className="mt-1 text-xs text-red-600">{errors.consentement}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="accent"
        disabled={status === "loading"}
        className="w-full py-3.5 text-base"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Envoi en cours...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Envoyer ma demande</span>
          </>
        )}
      </Button>
    </form>
  );
}
