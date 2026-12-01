"use client";

import { Button, Container } from "@/components/ui";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="py-24">
      <Container className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-accent">
          Incident temporaire
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-brand-primary">
          Impossible de charger cette page
        </h1>
        <p className="mt-3 text-sm text-brand-muted">
          Une erreur inattendue est survenue. Vous pouvez réessayer ou revenir à
          l&apos;accueil.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button variant="primary" onClick={reset}>
            Réessayer
          </Button>
          <Button href="/" variant="outline">
            Retour à l&apos;accueil
          </Button>
        </div>
      </Container>
    </div>
  );
}
