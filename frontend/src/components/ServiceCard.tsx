import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WPService } from "@/lib/wp";
import { brand } from "@/styles/tokens";
import { ServiceIcon } from "./ui";

export function getServiceCover(
  service: Pick<WPService, "slug" | "icon" | "featuredImage">
): string {
  if (service.featuredImage) {
    return service.featuredImage;
  }
  if (brand.images.serviceBySlug[service.slug]) {
    return brand.images.serviceBySlug[service.slug];
  }
  switch (service.icon) {
    case "smartphone":
      return brand.images.showcaseMobile;
    case "layers":
      return brand.images.showcaseSaas;
    case "shield-check":
      return brand.images.trustCloud3d;
    default:
      return brand.images.flatDev;
  }
}

export function ServiceCard({ service }: { service: WPService }) {
  const cover = getServiceCover(service);

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-primary/40 hover:shadow-xl hover:shadow-brand-primary/10"
    >
      <div>
        {/* Image d'illustration dédiée au service */}
        <div className="relative h-44 w-full overflow-hidden bg-brand-night">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-night/60 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-brand-primary shadow-md backdrop-blur">
            <ServiceIcon name={service.icon} className="h-5 w-5" />
          </div>
          <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-brand-primary-dark shadow transition group-hover:bg-brand-accent group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="p-5 pb-3">
          <h3 className="text-base font-bold text-slate-900 transition group-hover:text-brand-primary sm:text-lg">
            {service.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {service.excerpt}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary group-hover:text-brand-accent">
          <span>Explorer l&apos;offre</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
