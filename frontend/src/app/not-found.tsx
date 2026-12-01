import { Button, Container } from "@/components/ui";

export default function NotFoundPage() {
  return (
    <div className="py-24">
      <Container className="max-w-xl text-center">
        <p className="font-heading text-6xl font-extrabold text-brand-accent">404</p>
        <h1 className="mt-3 text-2xl font-bold text-brand-primary sm:text-3xl">
          Page introuvable
        </h1>
        <p className="mt-3 text-sm text-brand-muted">
          L&apos;article ou la page que vous recherchez n&apos;existe plus ou a été
          déplacé.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Button href="/" variant="primary">
            Retour à l&apos;accueil
          </Button>
          <Button href="/blog" variant="outline">
            Consulter le blog
          </Button>
        </div>
      </Container>
    </div>
  );
}
