import Link from "next/link";
import { Calendar, Clock, ArrowUpRight } from "lucide-react";
import type { WPPost } from "@/lib/wp";
import { brand } from "@/styles/tokens";

export function formatDateFr(dateStr: string): string {
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

export function PostCard({ post, index = 0 }: { post: WPPost; index?: number }) {
  const primaryCat = post.categories[0];
  const coverImage =
    post.featuredImage ||
    brand.images.blogFallbacks[
      (post.id + index) % brand.images.blogFallbacks.length
    ];

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-900/10">
      <div>
        <Link href={`/blog/${post.slug}`} className="relative block h-48 overflow-hidden bg-slate-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverImage}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          {primaryCat && (
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-brand-primary-dark backdrop-blur">
              {primaryCat.name}
            </span>
          )}
        </Link>

        <div className="p-6 pb-3">
          <div className="mb-2.5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
              {formatDateFr(post.date)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
              {post.readingTime} min
            </span>
          </div>
          <h3 className="text-lg font-bold leading-snug text-slate-900 transition group-hover:text-brand-primary">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3">
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary transition group-hover:text-brand-accent"
        >
          <span>Lire l&apos;article</span>
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
