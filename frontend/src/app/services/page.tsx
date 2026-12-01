import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Landmark,
  Truck,
  Rocket,
  ShieldCheck,
  MessageCircle,
  Lock,
  FileCode2,
} from "lucide-react";
import { brand } from "@/styles/tokens";
import { getServices } from "@/lib/wp";
import { Container } from "@/components/ui";
import { ServiceCard } from "@/components/ServiceCard";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Nos Services — Applications Mobiles, SaaS & Maintenance TMA",
  description:
    "Découvrez nos offres d'ingénierie digitale à Abidjan : applications mobiles sur mesure, plateformes SaaS, maintenance applicative (TMA) et audit/reprise de projets.",
};

const ENGAGEMENT_MODES = [
  {
    name: "Projet Sur Mesure",
    subtitle: "Applications mobiles & SaaS de A à Z",
    badge: "Le plus demandé",
    highlighted: true,
    items: [
      "Atelier de cadrage métier & maquettes validées",
      "Budget et délais figés avant développement",
      "Accès permanent Dev / Test / Production",
      "Intégration Mobile Money / API locales",
      "Formation des équipes & propriété 100 % du code",
    ],
    cta: "Chiffrer mon projet",
  },
  {
    name: "Maintenance & TMA",
    subtitle: "Sérénité totale après livraison",
    badge: "Coût prévisible",
    highlighted: false,
    items: [
      "Forfait mensuel ou annuel clair et contractualisé",
      "Correction prioritaire des anomalies (SLA défini)",
      "Mises à jour de sécurité & sauvegardes auto",
      "Monitoring de disponibilité 24/7",
      "Évolutions fonctionnelles planifiées par sprint",
    ],
    cta: "Sécuriser mon application",
  },
  {
    name: "Audit & Finalisation",
    subtitle: "Reprise de prototype ou code généré par IA",
    badge: "Rapide & pragmatique",
    highlighted: false,
    items: [
      "Audit sécurité, performance & dette technique",
      "Correction des failles critiques & API exposées",
      "Structuration propre sans repartir de zéro",
      "Mise en place d'environnements Dev / Test / Prod",
      "Accompagnement jusqu'à la mise en production",
    ],
    cta: "Demander un audit flash",
  },
];

const SECTORS = [
  {
    icon: Building2,
    title: "PME & Distribution",
    desc: "Digitalisation des ventes, gestion des commandes, CRM métier et suivi des équipes terrain.",
  },
  {
    icon: Landmark,
    title: "Banques & Assurances",
    desc: "Portails clients, applications internes sécurisées, environnements Dev/Test/Prod documentés.",
  },
  {
    icon: Truck,
    title: "Services & Logistique",
    desc: "Suivi d'interventions en temps réel, tableaux de bord opérationnels et notifications WhatsApp.",
  },
  {
    icon: Rocket,
    title: "Fondateurs & Startups",
    desc: "Transformation de prototypes IA ou MVP en produits industriels prêts à passer à l'échelle.",
  },
];

export default async function ServicesPage() {
  const { services } = await getServices();

  return (
    <div>
      {/* 1. HERO SERVICES */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] to-white py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary px-4 py-1.5 text-xs font-bold text-white">
                <span className="text-cyan-300">01.</span>
                <span>Offre NAFALLA Technologie</span>
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-brand-primary-dark sm:text-5xl">
                Des solutions digitales{" "}
                <span className="text-brand-primary">fiables</span>, livrées sans
                mauvaise surprise.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Du premier cadrage jusqu&apos;à la maintenance dans la durée, chaque
                prestation est structurée pour protéger votre budget, garantir la
                qualité technique et donner une visibilité totale à vos équipes.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-[#0EA5E9] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110"
                >
                  <span>Demander un devis clair</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={brand.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-brand-accent bg-white px-6 py-3 text-sm font-bold text-brand-primary-dark transition hover:bg-orange-50"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>Échanger sur WhatsApp</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.images.trustCloud3d}
                  alt="Architecture cloud et sécurité NAFALLA Technologie"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2. LES 4 EXPERTISES (LIVE WORDPRESS) */}
      <section className="py-14 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Catalogue d&apos;expertises
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-brand-primary-dark sm:text-3xl">
              4 pôles complémentaires pour couvrir tout le cycle de vie
            </h2>
          </Reveal>

          <StaggerGrid className="grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* 3. FORMULES D'ENGAGEMENT COMPARÉES */}
      <section className="bg-brand-surface py-16 sm:py-24">
        <Container>
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary px-4 py-1.5 text-xs font-bold text-white">
              <span className="text-cyan-300">02.</span>
              <span>Modes de collaboration</span>
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-brand-primary-dark">
              Choisissez le format adapté à votre maturité digitale
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Milieu de gamme maîtrisé, capable de monter vers des architectures
              haut de gamme selon vos enjeux.
            </p>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODES.map((mode) => (
              <StaggerItem key={mode.name}>
                <div
                  className={`flex h-full flex-col justify-between rounded-3xl border p-7 transition ${
                    mode.highlighted
                      ? "border-brand-primary bg-brand-night text-white shadow-2xl shadow-brand-primary/20"
                      : "border-slate-200 bg-white text-slate-900 shadow-sm hover:shadow-lg"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          mode.highlighted
                            ? "bg-brand-accent text-white"
                            : "bg-brand-primary/10 text-brand-primary"
                        }`}
                      >
                        {mode.badge}
                      </span>
                    </div>
                    <h3
                      className={`mt-5 text-xl font-extrabold ${
                        mode.highlighted ? "text-white" : "text-brand-primary-dark"
                      }`}
                    >
                      {mode.name}
                    </h3>
                    <p
                      className={`mt-1 text-xs ${
                        mode.highlighted ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {mode.subtitle}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-current/10 pt-5 text-sm">
                      {mode.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              mode.highlighted
                                ? "text-brand-secondary"
                                : "text-brand-primary"
                            }`}
                          />
                          <span
                            className={
                              mode.highlighted ? "text-slate-200" : "text-slate-600"
                            }
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/contact?service=${encodeURIComponent(mode.name)}`}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition ${
                      mode.highlighted
                        ? "bg-gradient-to-r from-brand-primary to-[#0EA5E9] text-white hover:brightness-110"
                        : "border-2 border-brand-accent bg-white text-brand-primary-dark hover:bg-orange-50"
                    }`}
                  >
                    <span>{mode.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* 4. SECTEURS ACCOMPAGNÉS + GARANTIES SÉCURITÉ */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.images.trustConsultation}
                  alt="Accompagnement conseil NAFALLA Technologie"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-200 bg-brand-surface p-4">
                  <Lock className="h-5 w-5 text-brand-primary" />
                  <p className="mt-2 text-xs font-bold text-brand-primary-dark">
                    Loi n° 2013-450
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    Protection stricte de vos données
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-brand-surface p-4">
                  <FileCode2 className="h-5 w-5 text-brand-accent" />
                  <p className="mt-2 text-xs font-bold text-brand-primary-dark">
                    Code 100 % à vous
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    Zéro verrouillage prestataire
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                  Secteurs d&apos;intervention
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-brand-primary-dark sm:text-3xl">
                  Une compréhension fine des réalités métier en Côte d&apos;Ivoire
                </h2>
              </Reveal>

              <StaggerGrid className="mt-7 grid gap-4 sm:grid-cols-2">
                {SECTORS.map((sec) => {
                  const Icon = sec.icon;
                  return (
                    <StaggerItem key={sec.title}>
                      <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-3.5 text-base font-bold text-brand-primary-dark">
                          {sec.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {sec.desc}
                        </p>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. CTA FINAL */}
      <section className="bg-brand-primary-dark py-16 text-white">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-300">
              <ShieldCheck className="h-4 w-4" />
              <span>Cadrage initial offert</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Vous préparez un appel d&apos;offres ou un nouveau produit ?
            </h2>
            <p className="mt-2 text-sm text-slate-200">
              Recevez une proposition structurée, chiffrée et transparente sous 48h.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-orange-600"
          >
            <span>Parler à un architecte</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </div>
  );
}
