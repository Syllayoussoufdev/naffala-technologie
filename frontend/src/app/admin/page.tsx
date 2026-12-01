import type { Metadata } from "next";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  Wrench,
  Files,
  Image as ImageIcon,
  FolderTree,
  ExternalLink,
  PlusCircle,
  Workflow,
  MessageCircle,
  Edit3,
  Eye,
  Lock,
} from "lucide-react";
import { getCategories, getPosts, getServices } from "@/lib/wp";
import { Card, Container } from "@/components/ui";
import { AdminSyncButton } from "@/components/AdminSyncButton";
import { formatDateFr } from "@/components/PostCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Espace Administration & CMS WordPress",
  description:
    "Accès centralisé à l'espace d'administration WordPress, gestion des pages, services, articles de blog et automatisations n8n / WhatsApp.",
  robots: { index: false, follow: false },
};

export default async function AdminPortalPage() {
  const wpBase =
    process.env.NEXT_PUBLIC_WP_ADMIN_URL || "http://localhost:8080";
  const n8nUrl = process.env.NEXT_PUBLIC_N8N_URL || "http://localhost:5678";
  const evoUrl =
    process.env.NEXT_PUBLIC_EVOLUTION_URL || "http://localhost:8085/manager";

  const [{ posts, total: totalPosts, source: postSource }, { services, source: svcSource }, categories] =
    await Promise.all([
      getPosts({ perPage: 10 }),
      getServices(),
      getCategories(),
    ]);

  const isLiveWp = postSource === "wordpress" || svcSource === "wordpress";

  const wpShortcuts = [
    {
      title: "Tableau de bord WordPress",
      desc: "Accès complet à l'interface d'administration WordPress (connexion sécurisée).",
      href: `${wpBase}/wp-admin/`,
      icon: LayoutDashboard,
      primary: true,
      badge: "Principal",
    },
    {
      title: "Articles du Blog",
      desc: "Publier, modifier ou planifier les actualités et guides techniques.",
      href: `${wpBase}/wp-admin/edit.php`,
      createHref: `${wpBase}/wp-admin/post-new.php`,
      createLabel: "Nouvel article",
      icon: FileText,
      badge: `${totalPosts} publiés`,
    },
    {
      title: "Services ESN (CPT)",
      desc: "Gérer les 4 offres NAFALLA affichées sur l'accueil et la page Services.",
      href: `${wpBase}/wp-admin/edit.php?post_type=service`,
      createHref: `${wpBase}/wp-admin/post-new.php?post_type=service`,
      createLabel: "Nouveau service",
      icon: Wrench,
      badge: `${services.length} actifs`,
    },
    {
      title: "Pages du Site",
      desc: "Créer ou éditer les contenus éditoriaux stockés dans WordPress.",
      href: `${wpBase}/wp-admin/edit.php?post_type=page`,
      createHref: `${wpBase}/wp-admin/post-new.php?post_type=page`,
      createLabel: "Nouvelle page",
      icon: Files,
      badge: "Éditorial",
    },
    {
      title: "Médiathèque & Images",
      desc: "Importer vos photos, logos et images à la une pour les articles.",
      href: `${wpBase}/wp-admin/upload.php`,
      icon: ImageIcon,
      badge: "Médias",
    },
    {
      title: "Catégories du Blog",
      desc: "Organiser les thématiques (IA, Transformation Digitale, TMA...).",
      href: `${wpBase}/wp-admin/edit-tags.php?taxonomy=category`,
      icon: FolderTree,
      badge: `${categories.length} catégories`,
    },
  ];

  return (
    <div className="bg-brand-surface pb-20 pt-10 sm:pt-14">
      <Container>
        {/* Header Espace Admin */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-primary-dark via-[#133A8A] to-brand-night p-7 text-white shadow-xl sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-cyan-200">
                  <Lock className="h-3.5 w-3.5" />
                  Espace Administration CMS
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {isLiveWp ? "WordPress Headless connecté" : "Mode cache statique"}
                </span>
              </div>
              <h1 className="mt-4 text-2xl font-extrabold sm:text-4xl">
                Gérer les pages, services &amp; contenus NAFALLA
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                Accédez en un clic à votre back-office WordPress (depuis téléphone
                ou ordinateur) pour publier un article, modifier un service ou
                importer vos médias.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={`${wpBase}/wp-admin/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-accent to-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Ouvrir WordPress Admin</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <AdminSyncButton />
            </div>
          </div>
        </div>

        {/* Raccourcis directs WordPress */}
        <section className="mt-10">
          <h2 className="mb-5 text-lg font-extrabold text-brand-primary-dark sm:text-xl">
            Accès rapides au back-office WordPress
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {wpShortcuts.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className={`flex flex-col justify-between rounded-3xl ${
                    item.primary ? "border-brand-primary/40 ring-1 ring-brand-primary/20" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-brand-surface px-3 py-1 text-[11px] font-bold text-slate-600">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-brand-primary-dark">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-primary-dark"
                    >
                      <span>Ouvrir</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    {item.createHref && (
                      <a
                        href={item.createHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-brand-accent px-3.5 py-2 text-xs font-bold text-brand-primary-dark transition hover:bg-orange-50"
                      >
                        <PlusCircle className="h-3.5 w-3.5 text-brand-accent" />
                        <span>{item.createLabel}</span>
                      </a>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Contenu publié en direct : Services + Articles */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Services publiés */}
          <Card className="rounded-3xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-brand-primary-dark">
                Services publiés ({services.length})
              </h2>
              <a
                href={`${wpBase}/wp-admin/post-new.php?post_type=service`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-brand-primary hover:text-brand-accent"
              >
                + Ajouter
              </a>
            </div>
            <div className="divide-y divide-slate-100">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {s.title}
                    </p>
                    <p className="text-[11px] text-slate-500">/services/{s.slug}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                      title="Voir sur le site"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Voir</span>
                    </Link>
                    <a
                      href={`${wpBase}/wp-admin/post.php?post=${s.id}&action=edit`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-brand-primary/10 px-2.5 py-1.5 text-[11px] font-bold text-brand-primary hover:bg-brand-primary hover:text-white"
                      title="Modifier dans WordPress"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Éditer</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Articles publiés */}
          <Card className="rounded-3xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-brand-primary-dark">
                Articles récents ({totalPosts})
              </h2>
              <a
                href={`${wpBase}/wp-admin/post-new.php`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-brand-primary hover:text-brand-accent"
              >
                + Écrire
              </a>
            </div>
            <div className="divide-y divide-slate-100">
              {posts.slice(0, 6).map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {p.title}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {formatDateFr(p.date)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <Link
                      href={`/blog/${p.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Voir</span>
                    </Link>
                    <a
                      href={`${wpBase}/wp-admin/post.php?post=${p.id}&action=edit`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-brand-primary/10 px-2.5 py-1.5 text-[11px] font-bold text-brand-primary hover:bg-brand-primary hover:text-white"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Éditer</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Accès Projet 2 : n8n & Evolution API WhatsApp */}
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-extrabold text-brand-primary-dark">
            Outils d&apos;automatisation (Projet 2)
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <Card className="flex items-center justify-between gap-4 rounded-3xl">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-accent/15 text-brand-accent">
                  <Workflow className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-brand-primary-dark">
                    Automatisations n8n
                  </h3>
                  <p className="text-xs text-slate-600">
                    Workflows prospects IA, CRM Google Sheets &amp; alertes.
                  </p>
                </div>
              </div>
              <a
                href={n8nUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-primary-dark px-4 py-2 text-xs font-bold text-white hover:bg-brand-primary"
              >
                <span>Ouvrir</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Card>

            <Card className="flex items-center justify-between gap-4 rounded-3xl">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#16A34A]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-brand-primary-dark">
                    WhatsApp Evolution API
                  </h3>
                  <p className="text-xs text-slate-600">
                    Connecter l&apos;instance naffala par QR code (+225 01 53 66 33 58).
                  </p>
                </div>
              </div>
              <a
                href={evoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white hover:bg-[#1ebe5d]"
              >
                <span>Manager</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Card>
          </div>
        </section>
      </Container>
    </div>
  );
}
