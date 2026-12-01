import type { Metadata } from "next";
import { brand } from "@/styles/tokens";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function MentionsLegalesPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-extrabold text-brand-primary-dark">
          Mentions légales
        </h1>
        <div className="wp-content mt-8">
          <h2>1. Éditeur du site</h2>
          <p>
            Le présent site est édité par <strong>{brand.fullName}</strong> (nom
            commercial : <strong>{brand.name}</strong>), entreprise de services du
            numérique (ESN) basée à {brand.contact.address}.
          </p>
          <p>
            Téléphone : {brand.contact.phone} — Email : {brand.contact.email}.
          </p>

          <h2>2. Hébergement</h2>
          <p>
            Le front-end Next.js est conçu pour un hébergement sur Vercel Inc.
            Le back-office éditorial repose sur WordPress en architecture headless.
          </p>

          <h2>3. Propriété intellectuelle</h2>
          <p>
            La marque {brand.name}, son logo, sa charte graphique et l&apos;ensemble
            des contenus présents sur ce site sont la propriété exclusive de{" "}
            {brand.fullName}. Toute reproduction non autorisée est interdite.
          </p>
        </div>
      </Container>
    </div>
  );
}
