import type { Metadata } from "next";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import { getCategories, getPosts } from "@/lib/wp";
import { brand } from "@/styles/tokens";
import { Button, Container } from "@/components/ui";
import { PostCard, formatDateFr } from "@/components/PostCard";
import { Reveal } from "@/components/MotionPrimitives";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog & Ressources — Transformation Digitale en Côte d'Ivoire",
  description:
    "Guides pratiques, retours d'expérience et conseils sur les applications mobiles, SaaS, maintenance applicative et gestion de projet à Abidjan.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page || "1") || 1);
  const category = sp.category ? Number(sp.category) : undefined;
  const search = sp.q?.trim() || undefined;

  const [{ posts, totalPages, total }, categories] = await Promise.all([
    getPosts({ page, perPage: 9, category, search }),
    getCategories(),
  ]);

  function buildUrl(next: { page?: number; category?: number; q?: string }) {
    const params = new URLSearchParams();
    if (next.page && next.page > 1) params.set("page", String(next.page));
    if (next.category) params.set("category", String(next.category));
    if (next.q) params.set("q", next.q);
    const qs = params.toString();
    return qs ? `/blog?${qs}` : "/blog";
  }

  const showFeatured = page === 1 && !category && !search && posts.length > 0;
  const featuredPost = showFeatured ? posts[0] : null;
  const gridPosts = showFeatured ? posts.slice(1) : posts;

  return (
    <div>
      {/* Header Blog */}
      <section className="bg-gradient-to-b from-[#F4F8FF] to-white pb-10 pt-14 sm:pt-20">
        <Container>
          <Reveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary px-4 py-1.5 text-xs font-bold text-white">
              <span className="text-cyan-300">01.</span>
              <span>Blog & Ressources NAFALLA</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-brand-primary-dark sm:text-5xl">
              Pédagogie, stratégie &{" "}
              <span className="text-brand-primary">retours de terrain.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Nos experts partagent des guides clairs et actionnables pour aider les
              dirigeants et équipes digitales en Côte d&apos;Ivoire à réussir leurs
              projets numériques sans mauvaise surprise.
            </p>
          </Reveal>

          {/* Article à la une */}
          {featuredPost && (
            <Reveal delay={0.1} className="mt-10">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition hover:shadow-xl lg:grid-cols-12"
              >
                <div className="relative h-64 overflow-hidden bg-brand-night lg:col-span-6 lg:h-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      featuredPost.featuredImage || brand.images.blogFallbacks[0]
                    }
                    alt={featuredPost.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-brand-accent px-3.5 py-1 text-xs font-bold text-white shadow">
                    À la une
                  </span>
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      {featuredPost.categories[0] && (
                        <span className="rounded-full bg-brand-primary/10 px-3 py-1 font-bold text-brand-primary">
                          {featuredPost.categories[0].name}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDateFr(featuredPost.date)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {featuredPost.readingTime} min
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-extrabold leading-snug text-brand-primary-dark transition group-hover:text-brand-primary">
                      {featuredPost.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {featuredPost.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-primary group-hover:text-brand-accent">
                    <span>Lire l&apos;article complet</span>
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          )}
        </Container>
      </section>

      {/* Filtres + Grille */}
      <section className="py-10 sm:py-16">
        <Container>
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <Link
                href={buildUrl({ q: search })}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  !category
                    ? "bg-brand-primary-dark text-white shadow-sm"
                    : "bg-brand-surface text-slate-600 hover:bg-slate-200"
                }`}
              >
                Tous ({total})
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={buildUrl({ category: cat.id, q: search })}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    category === cat.id
                      ? "bg-brand-primary-dark text-white shadow-sm"
                      : "bg-brand-surface text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            <form action="/blog" method="get" className="relative w-full lg:w-80">
              {category && <input type="hidden" name="category" value={category} />}
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                name="q"
                defaultValue={search || ""}
                placeholder="Rechercher un sujet..."
                aria-label="Rechercher un article"
                className="w-full rounded-full border border-slate-300 bg-white py-2.5 pl-11 pr-4 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </form>
          </div>

          {posts.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-brand-surface p-12 text-center">
              <p className="text-base font-bold text-brand-primary-dark">
                Aucun article ne correspond à votre recherche.
              </p>
              <Button href="/blog" variant="outline" className="mt-4">
                Réinitialiser les filtres
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post, i) => (
                <PostCard key={post.id} post={post} index={i + 1} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav
              aria-label="Pagination du blog"
              className="mt-12 flex items-center justify-center gap-3"
            >
              {page > 1 && (
                <Button
                  href={buildUrl({ page: page - 1, category, q: search })}
                  variant="outline"
                >
                  Précédent
                </Button>
              )}
              <span className="px-3 text-sm font-semibold text-slate-600">
                Page {page} sur {totalPages}
              </span>
              {page < totalPages && (
                <Button
                  href={buildUrl({ page: page + 1, category, q: search })}
                  variant="outline"
                >
                  Suivant
                </Button>
              )}
            </nav>
          )}
        </Container>
      </section>
    </div>
  );
}
