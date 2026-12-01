// src/styles/tokens.ts : Identité officielle NAFALLA Technologie (Palette C - Équilibre)

export const brand = {
  name: "NAFALLA",
  fullName: "NAFALLA Technologie",
  meaning: "« Aboutissement » en langue malinké",
  tagline: "NAFALLA. Jusqu'à l'aboutissement.",
  secondaryTagline: "Construire aujourd'hui, innover demain",
  valueProposition:
    "Pour les entreprises établies de Côte d'Ivoire qui veulent se digitaliser, NAFALLA conçoit des applications mobiles et des SaaS sur mesure, à un prix maîtrisé, avec un projet suivi en toute transparence et une maintenance dans la durée.",
  description:
    "ESN de nouvelle génération à Abidjan : développement d'applications mobiles et SaaS sur mesure, suivi transparent Dev/Test/Prod et maintenance applicative à coût prévisible.",
  mission:
    "Rendre la digitalisation sur mesure accessible et prévisible pour les entreprises ivoiriennes : un coût clair, un projet visible, une maintenance assurée.",
  vision:
    "Devenir l'ESN de référence de Côte d'Ivoire pour les applications et SaaS sur mesure, puis une référence en Afrique de l'Ouest francophone.",
  colors: {
    primary: "#1E63D6",       // Bleu Naffala
    primaryDark: "#0B1F68",   // Bleu Profond
    night: "#070D1A",         // Bleu Nuit profond
    secondary: "#06B6D4",     // Cyan Accent
    accent: "#F97316",        // Orange Impact
    whatsapp: "#25D366",
    bg: "#FFFFFF",
    surface: "#F4F7FB",
    text: "#1F2937",
    muted: "#64748B",
  },
  fonts: {
    heading: "Montserrat",
    accent: "Montserrat Alternates",
    body: "Montserrat",
  },
  radius: "16px",
  logos: {
    colorFull: "/brand/logo-color-full.png",
    whiteFull: "/brand/logo-white-full.png",
    iconColor: "/brand/logo-icon-color.png",
    iconWhite: "/brand/logo-icon-white.jpg",
    orangeFull: "/brand/logo-orange-full.jpg",
    blueFull: "/brand/logo-blue-full.jpg",
  },
  // Photographies modernes générées sur mesure pour l'univers NAFALLA Technologie (Abidjan)
  images: {
    heroCloud: "/images/trust-cloud-3d.jpg",
    heroExecutive: "/images/hero-executive.jpg",
    showcaseMobile: "/images/showcase-mobile.jpg",
    showcaseSaas: "/images/showcase-saas.jpg",
    showcaseAbidjan: "/images/showcase-abidjan.jpg",
    aboutLeadership: "/images/about-leadership.jpg",
    trustBuilding: "/images/trust-building.jpg",
    trustConsultation: "/images/trust-consultation.jpg",
    trustCloud3d: "/images/trust-cloud-3d.jpg",
    flatDev: "/images/flat-dev-coding.jpg",
    flatLead: "/images/flat-team-tracker.jpg",
    flatMobile: "/images/flat-mobile-growth.jpg",
    blogFallbacks: [
      "/images/flat-dev-coding.jpg",
      "/images/flat-team-tracker.jpg",
      "/images/flat-mobile-growth.jpg",
      "/images/showcase-saas.jpg",
      "/images/about-leadership.jpg",
    ],
    serviceBySlug: {
      "applications-mobiles-sur-mesure": "/images/showcase-mobile.jpg",
      "developpement-saas-logiciels-metier": "/images/showcase-saas.jpg",
      "maintenance-evolution-applicative": "/images/trust-cloud-3d.jpg",
      "audit-securisation-reprise-projet": "/images/flat-dev-coding.jpg",
    } as Record<string, string>,
  },
  contact: {
    phone: "+225 01 53 66 33 58",
    phoneHref: "tel:+2250153663358",
    whatsappUrl:
      "https://wa.me/2250153663358?text=Bonjour%20NAFALLA%20Technologie%2C%20je%20souhaite%20discuter%20d%27un%20projet%20digital.",
    email: "contact@naffala.ci",
    address: "Abidjan, Côte d'Ivoire",
    hours: "Lun - Ven : 08h00 - 18h00 · Support maintenance selon SLA",
    zones: "Abidjan & Côte d'Ivoire (PME, banques, assurances, distribution)",
  },
  techStack: [
    "Next.js",
    "React & TypeScript",
    "Flutter & Mobile",
    "WordPress Headless",
    "n8n Automatisation",
    "Gemini AI",
    "Evolution API WhatsApp",
    "PostgreSQL",
    "Docker",
    "Wave & Mobile Money",
    "Cloudflare",
    "CI/CD Dev · Test · Prod",
  ],
  bentoHighlights: [
    {
      title: "Coût maîtrisé",
      desc: "Devis clair, jalons transparents et zéro dépassement surprise.",
    },
    {
      title: "Maintenance définie",
      desc: "Contrat TMA clair après livraison : vous n'êtes jamais abandonné.",
    },
    {
      title: "Suivi Dev / Test / Prod",
      desc: "Testez votre produit à chaque sprint sans attendre la fin.",
    },
    {
      title: "Mobile & Paiement local",
      desc: "Optimisé 4G/3G et compatible Wave, Orange Money, MTN MoMo.",
    },
    {
      title: "IA & Automatisation",
      desc: "Workflows intelligents n8n + IA intégrés à vos outils métiers.",
    },
    {
      title: "Code 100 % à vous",
      desc: "Propriété complète du code source, des accès et de vos données.",
    },
  ],
  processSteps: [
    {
      step: "01",
      title: "Cadrage & Stratégie",
      desc: "Analyse de vos processus métier, maquettes claires et budget figé avant de coder.",
      tag: "Semaine 1",
    },
    {
      step: "02",
      title: "Design & Architecture",
      desc: "Interfaces sobres et modernes pensées pour l'adoption rapide par vos équipes.",
      tag: "Semaine 2",
    },
    {
      step: "03",
      title: "Sprints visibles (Dev / Test)",
      desc: "Suivi en direct sur nos environnements de test avec validation continue.",
      tag: "Itérations",
    },
    {
      step: "04",
      title: "Mise en ligne & TMA",
      desc: "Déploiement sécurisé en production, formation et maintenance contractualisée.",
      tag: "Dans la durée",
    },
  ],
  faqs: [
    {
      q: "Comment évitez-vous les dérives de budget sur un projet sur mesure ?",
      a: "Chaque projet démarre par un cadrage précis et des maquettes validées ensemble. Le budget, le périmètre et les jalons sont fixés à l'avance : aucune facturation cachée en cours de route.",
    },
    {
      q: "Que se passe-t-il une fois l'application ou le SaaS livré ?",
      a: "Contrairement aux prestataires qui disparaissent après la livraison, NAFALLA propose dès le départ un contrat de maintenance (TMA) à tarif clair : corrections de bugs garanties, mises à jour de sécurité et évolutions planifiées.",
    },
    {
      q: "À quoi sert concrètement votre application de suivi Dev / Test / Prod ?",
      a: "Elle supprime l'effet tunnel. Entre deux réunions, vous pouvez visualiser l'avancement des tâches, tester les nouvelles fonctionnalités sur un environnement dédié et valider chaque livraison en toute sérénité.",
    },
    {
      q: "Pouvez-vous reprendre ou sécuriser un prototype déjà créé avec l'IA ?",
      a: "Oui. Nous réalisons un audit rapide de votre code existant, corrigeons les failles de sécurité et structurons l'architecture pour passer en production sans repartir de zéro.",
    },
    {
      q: "Nos données et notre code source nous appartiennent-ils ?",
      a: "À 100 %. Vous êtes propriétaire de votre dépôt de code, de votre nom de domaine et de l'ensemble de vos données, dans le strict respect de la loi ivoirienne n° 2013-450.",
    },
  ],
  engagements: [
    { value: "100 %", label: "Visibilité Dev / Test / Prod" },
    { value: "Coût fixe", label: "Budget & maintenance contractualisés" },
    { value: "Mobile-first", label: "Pensé pour la Côte d'Ivoire" },
    { value: "Garanti", label: "Correction des bugs après livraison" },
  ],
  values: [
    {
      title: "Fiabilité",
      desc: "Nous livrons des solutions solides, dans les délais annoncés, et nous restons responsables de leur qualité après la livraison.",
    },
    {
      title: "Transparence",
      desc: "Communication honnête et directe à chaque étape du projet : avancement visible, coûts clairs, aucune opacité.",
    },
    {
      title: "Agilité",
      desc: "Nous restons flexibles pour répondre aux besoins qui évoluent en cours de projet.",
    },
    {
      title: "Accompagnement",
      desc: "Nous restons présents après la livraison : maintenance contractualisée, mises à jour et évolutions.",
    },
    {
      title: "Accessibilité",
      desc: "Nous expliquons simplement la technologie pour que chaque décideur comprenne exactement ce qu'il achète.",
    },
  ],
};
