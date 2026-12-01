import type { Metadata } from "next";
import { brand } from "@/styles/tokens";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
};

export default function ConfidentialitePage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-extrabold text-brand-primary-dark">
          Politique de confidentialité
        </h1>
        <div className="wp-content mt-8">
          <p>
            {brand.fullName} s&apos;engage à protéger vos données personnelles
            conformément à la{" "}
            <strong>loi ivoirienne n° 2013-450 du 19 juin 2013</strong> relative à
            la protection des données à caractère personnel.
          </p>

          <h2>1. Données collectées</h2>
          <p>
            Via notre formulaire de contact, nous collectons uniquement les données
            nécessaires au traitement de votre demande : nom, téléphone ou email
            professionnel, service concerné et description de votre projet.
          </p>

          <h2>2. Finalité et traitement automatisé</h2>
          <p>
            Vos données servent exclusivement à qualifier votre projet, établir un
            devis ou organiser un échange commercial. Un workflow automatisé (n8n +
            assistance IA) aide à résumer et prioriser les demandes entrantes ; toute
            réponse envoyée au client est validée par un membre de notre équipe.
          </p>

          <h2>3. Durée de conservation & droits</h2>
          <p>
            Les données prospects sont conservées au maximum 24 mois après le dernier
            échange. Vous pouvez demander l&apos;accès, la rectification ou la
            suppression de vos données à{" "}
            <a href={`mailto:${brand.contact.email}`}>{brand.contact.email}</a>.
          </p>
        </div>
      </Container>
    </div>
  );
}
