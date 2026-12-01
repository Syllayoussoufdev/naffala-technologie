import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import { getServiceBySlug, getServices } from "@/lib/wp";
import { Button, Card, Container, ServiceIcon } from "@/components/ui";
import { getServiceCover } from "@/components/ServiceCard";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service introuvable" };
  return {
    title: service.title,
    description: service.excerpt,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, { services }] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
  ]);

  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <Link
          href="/services"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-muted hover:text-brand-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Retour aux services</span>
        </Link>

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-brand bg-brand-primary/10 text-brand-primary">
              <ServiceIcon name={service.icon} className="h-7 w-7" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-brand-muted">
              {service.excerpt}
            </p>

            {/* Illustration dédiée du service */}
            <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200/80 shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getServiceCover(service)}
                alt={service.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div
              className="wp-content mt-8"
              dangerouslySetInnerHTML={{ __html: service.content }}
            />

            {service.galleryImages.length > 0 && (
              <div className="mt-10">
                <h2 className="mb-4 text-xl font-bold text-brand-primary">
                  Aperçus &amp; photos associées
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {service.galleryImages.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgUrl}
                        alt={`${service.title} — visuel ${idx + 1}`}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.steps.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-brand-primary">
                  Notre méthode d&apos;intervention
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {service.steps.map((step, i) => (
                    <Card key={step.title} className="p-5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-accent/15 text-sm font-bold text-brand-accent">
                        {i + 1}
                      </span>
                      <h3 className="mt-3 text-base font-bold text-brand-primary">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                        {step.desc}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {service.faq.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-brand-primary">
                  Questions fréquentes
                </h2>
                <div className="mt-5 space-y-4">
                  {service.faq.map((item) => (
                    <Card key={item.q} className="p-5">
                      <h3 className="text-base font-bold text-brand-primary">
                        {item.q}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                        {item.a}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            {service.benefits.length > 0 && (
              <Card className="bg-brand-surface">
                <h2 className="text-lg font-bold text-brand-primary">
                  Bénéfices clés
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-brand-text">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            <Card className="bg-brand-primary text-white">
              <h2 className="text-lg font-bold">Besoin de ce service ?</h2>
              <p className="mt-2 text-sm text-slate-300">
                Recevez une proposition personnalisée ou déclenchez une intervention
                rapide sur votre site.
              </p>
              <Button
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                variant="accent"
                className="mt-5 w-full"
              >
                <span>Demander un devis</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>

            {otherServices.length > 0 && (
              <Card>
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-muted">
                  Autres services
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {otherServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="text-sm font-medium text-brand-primary hover:text-brand-accent"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </aside>
        </div>
      </Container>
    </div>
  );
}
