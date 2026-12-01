import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { brand } from "@/styles/tokens";
import { Card, Container } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Demande de Devis",
  description:
    "Contactez NAFALLA Technologie à Abidjan par formulaire ou WhatsApp (+225 01 53 66 33 58) pour votre application mobile, SaaS ou maintenance.",
};

const EXCHANGE_STEPS = [
  {
    num: "01",
    title: "Réception & qualification (< 2 min)",
    desc: "Votre demande est analysée et transmise immédiatement sur notre WhatsApp commercial.",
  },
  {
    num: "02",
    title: "Appel de cadrage (20 min)",
    desc: "Un interlocuteur technique comprend vos enjeux, votre budget cible et vos délais.",
  },
  {
    num: "03",
    title: "Proposition chiffrée & transparente",
    desc: "Vous recevez un plan d'action clair incluant développement, suivi Dev/Test/Prod et TMA.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;

  return (
    <div>
      {/* Bandeau d'accueil Contact avec photo confiance */}
      <section className="bg-gradient-to-b from-[#F4F8FF] to-white py-12 sm:py-16">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary px-4 py-1.5 text-xs font-bold text-white">
                <span className="text-cyan-300">01.</span>
                <span>Contact & Cadrage</span>
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-brand-primary-dark sm:text-5xl">
                Parlons concrètement de{" "}
                <span className="text-brand-primary">votre projet.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Décrivez votre besoin en moins d&apos;une minute : que ce soit pour
                une application mobile, un SaaS métier, une maintenance ou un audit,
                nous vous répondons avec clarté et sans jargon.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.images.trustConsultation}
                  alt="Échange stratégique client NAFALLA Technologie"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Formulaire + Coordonnées + Déroulement */}
      <section className="pb-20 pt-4">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Card className="rounded-3xl p-7 sm:p-8">
                <h2 className="mb-1 text-xl font-extrabold text-brand-primary-dark">
                  Formulaire de demande de devis
                </h2>
                <p className="mb-6 text-xs text-slate-500">
                  Tous vos échanges restent strictement confidentiels (Loi n° 2013-450).
                </p>
                <ContactForm defaultService={sp.service || ""} />
              </Card>
            </div>

            <div className="space-y-6 lg:col-span-5">
              {/* WhatsApp Direct en vedette */}
              <Card className="rounded-3xl border-emerald-200 bg-emerald-50/80">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-md">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Réponse rapide sur WhatsApp
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Besoin d&apos;un premier avis rapide ou d&apos;une intervention
                      urgente ? Contactez directement notre ligne dédiée.
                    </p>
                    <a
                      href={brand.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1ebe5d]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp · {brand.contact.phone}</span>
                    </a>
                  </div>
                </div>
              </Card>

              {/* Coordonnées directes */}
              <Card className="rounded-3xl bg-brand-surface">
                <h2 className="text-base font-bold text-brand-primary-dark">
                  Coordonnées officielles
                </h2>
                <ul className="mt-4 space-y-3.5 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <div>
                      <p className="font-semibold text-brand-primary-dark">Siège</p>
                      <p className="text-xs text-slate-600">{brand.contact.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <div>
                      <p className="font-semibold text-brand-primary-dark">
                        Téléphone / WhatsApp
                      </p>
                      <a
                        href={brand.contact.phoneHref}
                        className="text-xs font-semibold text-brand-primary hover:underline"
                      >
                        {brand.contact.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <div>
                      <p className="font-semibold text-brand-primary-dark">Email</p>
                      <a
                        href={`mailto:${brand.contact.email}`}
                        className="text-xs font-semibold text-brand-primary hover:underline"
                      >
                        {brand.contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-secondary" />
                    <div>
                      <p className="font-semibold text-brand-primary-dark">Horaires</p>
                      <p className="text-xs text-slate-600">{brand.contact.hours}</p>
                    </div>
                  </li>
                </ul>
              </Card>

              {/* Déroulement de votre demande */}
              <Card className="rounded-3xl">
                <div className="flex items-center gap-2 text-sm font-bold text-brand-primary-dark">
                  <ShieldCheck className="h-4 w-4 text-brand-primary" />
                  <span>Comment se passe la suite ?</span>
                </div>
                <div className="mt-4 space-y-4">
                  {EXCHANGE_STEPS.map((s) => (
                    <div key={s.num} className="flex items-start gap-3">
                      <span className="font-brand-accent inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-xs font-extrabold text-brand-primary">
                        {s.num}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-brand-primary-dark">
                          {s.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-brand-surface px-3.5 py-2.5 text-[11px] font-semibold text-slate-600">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Devis détaillé gratuit et sans engagement</span>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
