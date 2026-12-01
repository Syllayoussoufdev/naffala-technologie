import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, Share2 } from "lucide-react";
import { getPostBySlug, getPosts } from "@/lib/wp";
import { brand } from "@/styles/tokens";
import { Badge, Button, Container } from "@/components/ui";
import { PostCard, formatDateFr } from "@/components/PostCard";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article introuvable" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, { posts: recentPosts }] = await Promise.all([
    getPostBySlug(slug),
    getPosts({ perPage: 4 }),
  ]);

  if (!post) notFound();

  const related = recentPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const shareUrl = `${siteUrl}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.authorName },
    publisher: { "@type": "Organization", name: brand.name },
  };

  return (
    <article className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Container className="max-w-4xl">
        <Link
          href="/blog"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-muted hover:text-brand-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Retour au blog</span>
        </Link>

        <div className="flex flex-wrap gap-2">
          {post.categories.map((cat) => (
            <Badge key={cat.id} variant="primary">
              {cat.name}
            </Badge>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-brand-primary sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-slate-200 pb-6 text-sm text-brand-muted">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4" />
            {post.authorName}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {formatDateFr(post.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {post.readingTime} min de lecture
          </span>
        </div>

        {/* Image de couverture systématique (image à la une WP ou illustration NAFALLA) */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 shadow-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              post.featuredImage ||
              brand.images.blogFallbacks[
                post.id % brand.images.blogFallbacks.length
              ]
            }
            alt={post.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div
          className="wp-content mt-8 text-base"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Galerie de photos associées (ajoutées dans WordPress) */}
        {post.galleryImages.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold text-brand-primary-dark">
              Photos associées
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {post.galleryImages.map((imgUrl, idx) => (
                <div
                  key={`${imgUrl}-${idx}`}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgUrl}
                    alt={`${post.title} — photo ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Partage social [EF-05, AC-02.2] */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-brand-primary">
            <Share2 className="h-4 w-4 text-brand-accent" />
            <span>Partager cet article :</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-brand-primary hover:bg-brand-surface"
            >
              LinkedIn
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-brand-primary hover:bg-brand-surface"
            >
              WhatsApp
            </a>
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-brand-primary hover:bg-brand-surface"
            >
              Telegram
            </a>
          </div>
        </div>

        {/* CTA fin d'article */}
        <div className="mt-10 rounded-brand bg-brand-primary p-7 text-white sm:flex sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold">Un projet digital à concrétiser ?</h2>
            <p className="mt-1 text-sm text-slate-200">
              Applications mobiles, SaaS sur mesure et maintenance : parlons-en gratuitement.
            </p>
          </div>
          <Button href="/contact" variant="accent" className="mt-4 sm:mt-0">
            Nous contacter
          </Button>
        </div>

        {/* 3 articles liés [AC-02.2] */}
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-6 text-2xl font-bold text-brand-primary">
              Articles recommandés
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <PostCard key={r.id} post={r} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </article>
  );
}
