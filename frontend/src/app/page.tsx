import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Layers,
  Smartphone,
  Building2,
  Eye,
  Wallet,
  Globe2,
} from "lucide-react";
import { brand } from "@/styles/tokens";
import { getPosts, getServices, getSiteMedia } from "@/lib/wp";
import { Container } from "@/components/ui";
import { ServiceCard } from "@/components/ServiceCard";
import { PostCard } from "@/components/PostCard";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HeroWarmBackground,
  HeroTrackerMockup,
  TechMarquee,
  FaqAccordion,
} from "@/components/MotionPrimitives";

export const revalidate = 300;

const SHOWCASE_CARDS = [
  {
    title: "Applications Mobiles",
    subtitle: "iOS, Android & Paiement Mobile",
    image: brand.images.showcaseMobile,
    href: "/services/applications-mobiles-sur-mesure",
    icon: Smartphone,
  },
  {
    title: "SaaS & Plateformes",
    subtitle: "Ventes, CRM & outils métier",
    image: brand.images.showcaseSaas,
    href: "/services/developpement-saas-logiciels-metier",
    icon: Layers,
  },
  {
    title: "Standards & TMA",
    subtitle: "Fiabilité & sécurité continue",
    image: brand.images.showcaseAbidjan,
    href: "/services/maintenance-evolution-applicative",
    icon: Building2,
  },
];

const CORE_PILLARS = [
  {
    icon: Wallet,
    title: "Budget & TMA figés",
    desc: "Zéro dépassement, maintenance claire.",
  },
  {
    icon: Eye,
    title: "Suivi Dev / Test / Prod",
    desc: "Visibilité temps réel sur chaque sprint.",
  },
  {
    icon: Globe2,
    title: "Pensé pour Abidjan",
    desc: "Rapide en 4G & compatible Mobile Money.",
  },
];

function SectionPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary px-4 py-1.5 text-xs font-bold text-white shadow-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
      <span>{label}</span>
    </span>
  );
}

export default async function HomePage() {
  const [{ services }, { posts }, siteMedia] = await Promise.all([
    getServices(),
    getPosts({ perPage: 3 }),
    getSiteMedia(),
  ]);

  const showcaseCards = [
    { ...SHOWCASE_CARDS[0], image: siteMedia.showcase_mobile || SHOWCASE_CARDS[0].image },
    { ...SHOWCASE_CARDS[1], image: siteMedia.showcase_saas || SHOWCASE_CARDS[1].image },
    { ...SHOWCASE_CARDS[2], image: siteMedia.showcase_abidjan || SHOWCASE_CARDS[2].image },
  ];

  return (
    <>
      {/* 1. HERO ÉPURÉ — Portrait chaleureux en arrière-plan à droite + Texte ultra-concis */}
      <section className="relative flex min-h-[500px] items-center overflow-hidden bg-white py-12 sm:min-h-[580px] sm:py-16">
        <HeroWarmBackground />

        <Container className="relative z-10">
          <div className="max-w-lg lg:max-w-xl">
            <Reveal delay={0.05} y={14}>
              <div className="mb-5">
                <SectionPill label="NAFALLA Technologie · Solutions Digitales" />
              </div>
            </Reveal>

            <Reveal delay={0.12} y={18}>
              <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-primary-dark sm:text-5xl lg:text-[56px]">
                Construire aujourd&apos;hui,{" "}
                <span className="relative inline-block text-brand-accent">
                  <span className="font-brand-accent">innover demain</span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block h-1.5 w-full rounded-full bg-brand-accent"
                  />
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.18} y={16}>
              <p className="mt-4 max-w-lg text-sm font-semibold leading-relaxed text-slate-700 sm:text-base">
                Concrétisez votre transformation avec des solutions sur mesure.
                De l&apos;idée à l&apos;aboutissement, nous façonnons vos outils
                SaaS et mobiles pour piloter demain.
              </p>
            </Reveal>

            <Reveal delay={0.25} y={14}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brand-primary to-[#0EA5E9] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-primary/30 transition hover:brightness-110"
                >
                  <span>Explorer nos solutions</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-brand-accent bg-white/95 px-6 py-3 text-sm font-bold text-brand-primary-dark shadow-sm backdrop-blur transition hover:bg-orange-50"
                >
                  <span>Démarrer un projet</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.32} y={14}>
              <div className="mt-9 grid max-w-md grid-cols-3 gap-3 rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 shadow-sm backdrop-blur-md">
                <div>
                  <p className="font-brand-accent text-lg font-extrabold text-brand-primary sm:text-xl">
                    100 %
                  </p>
                  <p className="text-[11px] font-medium text-slate-600">
                    Dev / Test / Prod
                  </p>
                </div>
                <div>
                  <p className="font-brand-accent text-lg font-extrabold text-brand-primary-dark sm:text-xl">
                    Coût fixe
                  </p>
                  <p className="text-[11px] font-medium text-slate-600">
                    TMA définie
                  </p>
                </div>
                <div>
                  <p className="font-brand-accent text-lg font-extrabold text-brand-accent sm:text-xl">
                    Abidjan
                  </p>
                  <p className="text-[11px] font-medium text-slate-600">
                    Proximité
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2. MARQUEE STACK TECHNIQUE */}
      <TechMarquee />

      {/* 3. DIFFÉRENCIATEUR VISUEL : TRACKER DEV / TEST / PROD + ILLUSTRATION FLAT DESIGN */}
      <section className="bg-brand-surface py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <HeroTrackerMockup />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <Reveal>
                <SectionPill label="Visibilité totale" />
                <h2 className="mt-3 text-2xl font-extrabold leading-tight text-brand-primary-dark sm:text-4xl">
                  Suivez votre projet en direct, sans zone d&apos;ombre.
                </h2>
              </Reveal>

              {/* Illustration Flat Design africaine moderne */}
              <Reveal delay={0.1} className="mt-5">
                <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={siteMedia.flat_lead || brand.images.flatLead}
                    alt="Suivi de projet transparent NAFALLA"
                    loading="lazy"
                    className="aspect-[16/9] w-full rounded-2xl object-cover"
                  />
                </div>
              </Reveal>

              <StaggerGrid className="mt-5 grid gap-3 sm:grid-cols-3">
                {CORE_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <StaggerItem key={pillar.title}>
                      <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
                        <Icon className="h-5 w-5 text-brand-primary" />
                        <h3 className="mt-2.5 text-xs font-bold text-brand-primary-dark">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-[11px] leading-snug text-slate-600">
                          {pillar.desc}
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

      {/* 4. NOS 4 EXPERTISES (COURTES & SCANNABLES) */}
      <section className="py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <SectionPill label="Nos expertises" />
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-primary-dark sm:text-4xl">
                  4 pôles pour accélérer votre digitalisation
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-accent bg-white px-5 py-2.5 text-sm font-bold text-brand-primary-dark transition hover:bg-orange-50"
              >
                <span>Voir les détails</span>
                <ArrowUpRight className="h-4 w-4 text-brand-accent" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* 5. VITRINE SOMBRE VISUELLE + FLAT DESIGN DÉVELOPPEUR IA */}
      <section className="relative overflow-hidden bg-brand-night py-16 text-white sm:py-20">
        <Container className="relative">
          <div className="mb-10 grid items-center gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Ingénierie &amp; IA
              </span>
              <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
                L&apos;agilité de l&apos;IA, la rigueur d&apos;une vraie ESN.
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                Des produits rapides, sécurisés et maintenus sur la durée à Abidjan.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={siteMedia.flat_dev || brand.images.flatDev}
                  alt="Développeur africain et ingénierie IA NAFALLA"
                  loading="lazy"
                  className="aspect-[16/9] w-full rounded-2xl object-cover"
                />
              </div>
            </Reveal>
          </div>

          <StaggerGrid className="grid gap-5 md:grid-cols-3">
            {showcaseCards.map((card) => {
              const Icon = card.icon;
              return (
                <StaggerItem key={card.title}>
                  <Link
                    href={card.href}
                    className="group relative block h-64 overflow-hidden rounded-3xl border border-white/15 bg-slate-900 shadow-xl"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-night via-brand-night/35 to-transparent" />
                    <div className="absolute left-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-brand-night/60 text-white backdrop-blur">
                      <Icon className="h-4 w-4 text-brand-secondary" />
                    </div>
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-base font-bold text-white">{card.title}</p>
                        <p className="text-xs text-slate-300">{card.subtitle}</p>
                      </div>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-accent text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </Container>
      </section>

      {/* 6. MÉTHODE EN 4 ÉTAPES + ILLUSTRATION FLAT DESIGN */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionPill label="Méthode claire" />
              <h2 className="mt-3 text-2xl font-extrabold text-brand-primary-dark sm:text-3xl">
                De l&apos;idée au produit en 4 étapes.
              </h2>
              <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-brand-surface p-2 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={siteMedia.flat_mobile || brand.images.flatMobile}
                  alt="Croissance mobile et digitale NAFALLA"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </Reveal>

            <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {brand.processSteps.map((p) => (
                <StaggerItem key={p.step}>
                  <div className="h-full rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="font-brand-accent inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary/10 text-sm font-extrabold text-brand-primary">
                        {p.step}
                      </span>
                      <span className="rounded-full bg-brand-surface px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                        {p.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-brand-primary-dark sm:text-base">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {p.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </Container>
      </section>

      {/* 7. BLOG & RESSOURCES */}
      <section className="bg-brand-surface py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <SectionPill label="Blog" />
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-primary-dark sm:text-3xl">
                  Derniers articles
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-accent bg-white px-5 py-2.5 text-sm font-bold text-brand-primary-dark transition hover:bg-orange-50"
              >
                <span>Tout lire</span>
                <ArrowUpRight className="h-4 w-4 text-brand-accent" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {posts.map((post, i) => (
              <StaggerItem key={post.id}>
                <PostCard post={post} index={i} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* 8. FAQ COMPACTE */}
      <section className="py-14 sm:py-20">
        <Container>
          <Reveal className="mb-8 text-center">
            <SectionPill label="FAQ" />
            <h2 className="mt-3 text-2xl font-extrabold text-brand-primary-dark sm:text-3xl">
              Questions fréquentes
            </h2>
          </Reveal>
          <FaqAccordion items={brand.faqs.slice(0, 4)} />
        </Container>
      </section>

      {/* 9. CTA FINAL CONCIS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-primary-dark via-[#12398F] to-brand-night py-16 text-white">
        <Container className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Reveal className="max-w-xl">
            <p className="font-brand-accent text-xs font-bold uppercase tracking-widest text-cyan-300">
              {brand.tagline}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">
              Prêt à lancer votre projet ?
            </h2>
            <p className="mt-2 text-sm text-slate-200">
              Cadrage gratuit et réponse WhatsApp en moins de 2 minutes.
            </p>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-[#0EA5E9] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
            >
              <span>Demander un devis</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={brand.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
