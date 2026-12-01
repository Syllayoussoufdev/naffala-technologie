import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Eye,
  Zap,
  HeartHandshake,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Users,
  Building2,
  Code2,
} from "lucide-react";
import { brand } from "@/styles/tokens";
import { Badge, Card, Container } from "@/components/ui";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "À propos de NAFALLA Technologie",
  description: `Découvrez l'histoire de ${brand.fullName}, sa mission, sa vision, ses cibles et ses 5 piliers en Côte d'Ivoire.`,
};

const VALUE_ICONS = [ShieldCheck, Eye, Zap, HeartHandshake, BookOpen];

const AUDIENCES = [
  {
    icon: Building2,
    role: "Dirigeants de PME établies",
    need: "Digitaliser les ventes et le suivi client sans interrompre l'activité ni craindre une maintenance imprévisible.",
    answer: "Logiciels simples d'adoption, formation d'équipe et forfait TMA clair.",
  },
  {
    icon: Users,
    role: "Responsables Transformation Digitale",
    need: "Mener un projet stratégique (banque, assurance, grande entreprise) à terme sans effet tunnel.",
    answer: "Environnements Dev / Test / Prod, livrables documentés et suivi transparent.",
  },
  {
    icon: Code2,
    role: "Fondateurs & Développeurs Solo",
    need: "Transformer un prototype ou code généré par IA en produit fiable, sécurisé et scalable.",
    answer: "Audit pragmatique, sécurisation et finalisation sans repartir de zéro.",
  },
];

const WE_ARE = [
  "Pédagogues : nous expliquons simplement la technologie pour chaque décideur.",
  "Directs et rassurants : nous disons ce qui sera fait, quand et à quel coût.",
  "Audacieux : nous vous aidons à moderniser durablement votre organisation.",
  "Disponibles : présents pendant le projet et après la livraison.",
];

const WE_ARE_NOT = [
  "Arrogants : jamais de jargon inutile ni de posture de « sachant ».",
  "Évasifs : aucun flou sur les prix, les délais ou la maintenance.",
  "Bradeurs : nous ne sacrifions jamais la sécurité ni la qualité du code.",
  "Absents après livraison : vous gardez un partenaire identifié à Abidjan.",
];

export default function AboutPage() {
  return (
    <div>
      {/* 1. HERO INSTITUTIONNEL */}
      <section className="bg-gradient-to-b from-[#F4F8FF] to-white py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary px-4 py-1.5 text-xs font-bold text-white">
                <span className="text-cyan-300">01.</span>
                <span>À propos de NAFALLA</span>
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-brand-primary-dark sm:text-5xl">
                {brand.name} signifie{" "}
                <span className="font-brand-accent text-brand-primary">
                  « aboutissement »
                </span>{" "}
                en langue malinké.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Ce nom exprime ce que nos clients achètent réellement : aller au
                bout de leur projet de transformation numérique, de l&apos;idée
                jusqu&apos;à un produit qui fonctionne et qui dure. Il porte aussi
                un ancrage local fort, pour une marque ivoirienne qui assume ses
                racines et son exigence.
              </p>
              <p className="mt-4 text-sm font-bold text-brand-accent">
                {brand.tagline} — {brand.secondaryTagline}.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-3xl shadow-xl sm:col-span-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brand.images.trustBuilding}
                    alt="Architecture moderne NAFALLA Technologie à Abidjan"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brand.images.aboutLeadership}
                    alt="Direction projet NAFALLA"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center rounded-2xl bg-brand-primary-dark p-5 text-white shadow-md">
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                    Notre raison d&apos;être
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-relaxed">
                    Accompagner les entreprises ivoiriennes jusqu&apos;à
                    l&apos;aboutissement de leur transformation numérique.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2. MISSION & VISION */}
      <section className="py-14">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <Card className="h-full rounded-3xl border-t-4 border-t-brand-primary">
                <Badge variant="primary" className="mb-3">
                  Notre Mission
                </Badge>
                <h2 className="text-xl font-extrabold text-brand-primary-dark">
                  Rendre la digitalisation accessible et prévisible
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {brand.mission}
                </p>
              </Card>
            </Reveal>

            <Reveal delay={0.1}>
              <Card className="h-full rounded-3xl border-t-4 border-t-brand-accent bg-brand-surface">
                <Badge variant="accent" className="mb-3">
                  Vision à 5 ans
                </Badge>
                <h2 className="text-xl font-extrabold text-brand-primary-dark">
                  L&apos;ESN de référence en Côte d&apos;Ivoire et en Afrique de l&apos;Ouest
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {brand.vision}
                </p>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. POUR QUI CONSTRUISONS-NOUS ? */}
      <section className="bg-brand-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary px-4 py-1.5 text-xs font-bold text-white">
              <span className="text-cyan-300">02.</span>
              <span>Nos cibles</span>
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-brand-primary-dark sm:text-3xl">
              Pensé pour les décideurs qui veulent des résultats concrets
            </h2>
          </Reveal>

          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {AUDIENCES.map((a) => {
              const Icon = a.icon;
              return (
                <StaggerItem key={a.role}>
                  <Card className="flex h-full flex-col justify-between rounded-3xl">
                    <div>
                      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-brand-primary-dark">
                        {a.role}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {a.need}
                      </p>
                    </div>
                    <div className="mt-5 rounded-2xl bg-brand-surface p-3.5 text-xs font-semibold text-brand-primary-dark">
                      Réponse NAFALLA : {a.answer}
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </Container>
      </section>

      {/* 4. LES 5 PILIERS */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary px-4 py-1.5 text-xs font-bold text-white">
              <span className="text-cyan-300">03.</span>
              <span>Identité de marque</span>
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-brand-primary-dark sm:text-3xl">
              Les 5 piliers de NAFALLA Technologie
            </h2>
          </Reveal>

          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {brand.values.map((v, i) => {
              const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
              return (
                <StaggerItem key={v.title}>
                  <Card className="h-full rounded-3xl">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-brand-primary-dark">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {v.desc}
                    </p>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </Container>
      </section>

      {/* 5. NOTRE POSTURE (CE QUE NOUS SOMMES / CE QUE NOUS NE SOMMES PAS) */}
      <section className="bg-brand-night py-16 text-white sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-secondary">
              Culture & Exigence
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Une relation de confiance fondée sur la clarté
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-emerald-500/25 bg-white/[0.04] p-7">
                <h3 className="text-lg font-bold text-emerald-300">
                  Ce que nous sommes
                </h3>
                <ul className="mt-5 space-y-3.5 text-sm text-slate-200">
                  {WE_ARE.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-orange-500/25 bg-white/[0.04] p-7">
                <h3 className="text-lg font-bold text-orange-300">
                  Ce que nous ne sommes jamais
                </h3>
                <ul className="mt-5 space-y-3.5 text-sm text-slate-200">
                  {WE_ARE_NOT.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-brand-primary to-[#0EA5E9] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                Prêt à échanger sur votre prochain projet ?
              </h2>
              <p className="mt-1 text-sm text-blue-50">
                Premier entretien de cadrage offert, sans engagement.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand-primary-dark shadow-lg transition hover:bg-orange-50"
            >
              <span>Prendre contact</span>
              <ArrowRight className="h-4 w-4 text-brand-accent" />
            </Link>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
