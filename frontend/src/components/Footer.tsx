import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { brand } from "@/styles/tokens";
import { Container } from "./ui";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-night text-slate-300">
      {/* Lueur subtile en haut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/60 to-transparent"
      />

      <Container className="pb-8 pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            {/* Vrai logo officiel NAFALLA blanc (fusionné sur fond sombre) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={brand.logos.whiteFull}
              alt={brand.fullName}
              className="h-10 w-auto object-contain mix-blend-screen"
            />
            <p className="mt-4 text-sm font-semibold text-white">{brand.tagline}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {brand.secondaryTagline} · ESN de nouvelle génération à Abidjan.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-white">
                  Nos Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-white">
                  Blog & Ressources
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="transition hover:text-white">
                  À propos de NAFALLA
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Demander un devis
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Contact direct
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                <span>{brand.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-accent" />
                <a href={brand.contact.phoneHref} className="hover:text-white">
                  {brand.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-secondary" />
                <a href={`mailto:${brand.contact.email}`} className="hover:text-white">
                  {brand.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href={brand.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp Direct
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Légal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/mentions-legales" className="transition hover:text-white">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/confidentialite" className="transition hover:text-white">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  Espace Administration (CMS)
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              Conforme à la loi ivoirienne n° 2013-450 relative à la protection
              des données personnelles.
            </p>
          </div>
        </div>

        {/* Grande signature visuelle façon Portfolio */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex items-center justify-center py-4 opacity-90">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={brand.logos.whiteFull}
              alt="NAFALLA"
              className="h-14 w-auto object-contain mix-blend-screen sm:h-20"
            />
          </div>
          <div className="mt-4 flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
            <p>
              © {year} {brand.fullName}. Tous droits réservés.
            </p>
            <p>NAFALLA — « Aboutissement » en langue malinké</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
