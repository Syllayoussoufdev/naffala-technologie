"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import { brand } from "@/styles/tokens";
import { Container } from "./ui";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between sm:h-[72px]">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
          aria-label={brand.fullName}
        >
          {/* Vrai logo officiel NAFALLA PNG transparent */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={brand.logos.colorFull}
            alt={brand.fullName}
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50/90 p-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-white text-brand-primary font-semibold shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={brand.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discuter sur WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/15 text-[#16A34A] transition hover:scale-105 hover:bg-[#25D366] hover:text-white"
            title="Discuter sur WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-slate-950 py-2 pl-5 pr-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-primary"
          >
            <span>Démarrer un projet</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-accent text-white transition group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full p-2 text-slate-900 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-base font-medium ${
                    active
                      ? "bg-brand-primary/10 text-brand-primary font-semibold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <div className="flex gap-2">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-slate-950 py-3 text-center text-sm font-semibold text-white"
                >
                  Démarrer un projet
                </Link>
                <a
                  href={brand.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-4 text-white"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-brand-surface py-2.5 text-center text-xs font-bold text-brand-primary"
              >
                Espace Administration WordPress (CMS)
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
