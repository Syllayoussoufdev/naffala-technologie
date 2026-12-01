// Client API WordPress REST typé avec repli gracieux [EF-02, EF-04, ENF-09, T2.4]

const WP_API_URL =
  process.env.WORDPRESS_API_URL || "http://localhost:8080/wp-json/wp/v2";

export interface WPCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface WPPost {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  authorName: string;
  featuredImage: string | null;
  galleryImages: string[];
  categories: WPCategory[];
  readingTime: number;
}

export interface ServiceStep {
  title: string;
  desc: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface WPService {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  icon: string;
  order: number;
  featuredImage: string | null;
  galleryImages: string[];
  benefits: string[];
  steps: ServiceStep[];
  faq: ServiceFaq[];
}

export interface SiteMediaOverrides {
  showcase_mobile?: string;
  showcase_saas?: string;
  showcase_abidjan?: string;
  flat_lead?: string;
  flat_dev?: string;
  flat_mobile?: string;
  about_leadership?: string;
}

export interface PaginatedPosts {
  posts: WPPost[];
  total: number;
  totalPages: number;
  source: "wordpress" | "fallback";
}

interface RawWPRendered {
  rendered?: string;
}

interface RawWPPost {
  id: number;
  slug: string;
  date: string;
  title?: RawWPRendered;
  excerpt?: RawWPRendered;
  content?: RawWPRendered;
  naffala_gallery?: string[];
  _embedded?: {
    author?: Array<{ name?: string }>;
    "wp:featuredmedia"?: Array<{ source_url?: string }>;
    "wp:term"?: Array<Array<{ id: number; name: string; slug: string; count?: number }>>;
  };
}

interface RawWPService {
  id: number;
  slug: string;
  menu_order?: number;
  title?: RawWPRendered;
  excerpt?: RawWPRendered;
  content?: RawWPRendered;
  naffala_gallery?: string[];
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url?: string }>;
  };
  meta?: {
    service_icon?: string;
    service_order?: number;
    service_benefits?: string;
    service_steps?: string;
    service_faq?: string;
  };
}

/**
 * Réécrit toute URL WordPress /wp-content/uploads/... vers notre proxy Next.js /api/wp-media/...
 * afin que les photos uploadées dans WordPress fonctionnent sur PC, mobile et tunnels HTTPS.
 */
export function rewriteWpMediaUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url.match(/\/wp-content\/uploads\/(.+)$/i);
  if (match?.[1]) {
    return `/api/wp-media/${match[1]}`;
  }
  return url;
}

function rewriteHtmlMediaUrls(html: string): string {
  return html.replace(
    /https?:\/\/[^"'\s]+\/wp-content\/uploads\/([^"'\s]+)/gi,
    "/api/wp-media/$1"
  );
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&#038;/g, "&")
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, "–")
    .replace(/&#8220;/g, "«")
    .replace(/&#8221;/g, "»")
    .replace(/&rsquo;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

export function sanitizeHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "");
}

export function estimateReadingTime(html: string): number {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function safeJsonParse<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapPost(raw: RawWPPost): WPPost {
  const content = rewriteHtmlMediaUrls(sanitizeHtml(raw.content?.rendered || ""));
  const terms = raw._embedded?.["wp:term"]?.[0] || [];
  const gallery = Array.isArray(raw.naffala_gallery)
    ? raw.naffala_gallery
        .map((u) => rewriteWpMediaUrl(u))
        .filter((u): u is string => Boolean(u))
    : [];

  return {
    id: raw.id,
    slug: raw.slug,
    date: raw.date,
    title: stripHtml(raw.title?.rendered || ""),
    excerpt: stripHtml(raw.excerpt?.rendered || ""),
    content,
    authorName: raw._embedded?.author?.[0]?.name || "Équipe NAFALLA",
    featuredImage: rewriteWpMediaUrl(
      raw._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null
    ),
    galleryImages: gallery,
    categories: terms.map((t) => ({
      id: t.id,
      name: t.name,
      slug: t.slug,
      count: t.count || 0,
    })),
    readingTime: estimateReadingTime(content),
  };
}

function mapService(raw: RawWPService): WPService {
  const gallery = Array.isArray(raw.naffala_gallery)
    ? raw.naffala_gallery
        .map((u) => rewriteWpMediaUrl(u))
        .filter((u): u is string => Boolean(u))
    : [];

  return {
    id: raw.id,
    slug: raw.slug,
    title: stripHtml(raw.title?.rendered || ""),
    excerpt: stripHtml(raw.excerpt?.rendered || ""),
    content: rewriteHtmlMediaUrls(sanitizeHtml(raw.content?.rendered || "")),
    icon: raw.meta?.service_icon || "code-2",
    order: raw.meta?.service_order ?? raw.menu_order ?? 0,
    featuredImage: rewriteWpMediaUrl(
      raw._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null
    ),
    galleryImages: gallery,
    benefits: safeJsonParse<string[]>(raw.meta?.service_benefits, []),
    steps: safeJsonParse<ServiceStep[]>(raw.meta?.service_steps, []),
    faq: safeJsonParse<ServiceFaq[]>(raw.meta?.service_faq, []),
  };
}

// Données de repli NAFALLA Technologie si WordPress est temporairement indisponible [ENF-09]
const FALLBACK_CATEGORIES: WPCategory[] = [
  { id: 1, name: "Transformation Digitale", slug: "transformation-digitale", count: 1 },
  { id: 2, name: "Applications & SaaS", slug: "applications-saas", count: 2 },
  { id: 3, name: "Maintenance & Fiabilité", slug: "maintenance-fiabilite", count: 1 },
  { id: 4, name: "Gestion de Projet", slug: "gestion-de-projet", count: 1 },
];

const FALLBACK_SERVICES: WPService[] = [
  {
    id: 1,
    slug: "applications-mobiles-sur-mesure",
    title: "Applications Mobiles sur Mesure",
    excerpt:
      "Conception et développement d'applications iOS et Android adaptées aux usages ivoiriens : mobile-first et paiement mobile.",
    content:
      "<p>Nous concevons des applications mobiles robustes, rapides et pensées pour l'adoption réelle en Côte d'Ivoire.</p>",
    icon: "smartphone",
    order: 1,
    featuredImage: null,
    galleryImages: [],
    benefits: [
      "Budget clair dès le départ sans dérive",
      "Intégration native des paiements mobiles locaux",
      "Suivi transparent Dev / Test / Production",
    ],
    steps: [
      { title: "Cadrage & Maquettes", desc: "Validation visuelle avant développement." },
      { title: "Développement Agile", desc: "Livraisons régulières visibles en continu." },
      { title: "Mise en ligne & TMA", desc: "Publication stores et maintenance contractualisée." },
    ],
    faq: [],
  },
  {
    id: 2,
    slug: "developpement-saas-logiciels-metier",
    title: "Développement de SaaS & Logiciels sur Mesure",
    excerpt:
      "Digitalisez vos ventes, votre suivi client et vos opérations internes avec une plateforme web sur mesure et évolutive.",
    content:
      "<p>Remplacez les processus manuels chronophages par un outil en ligne taillé sur vos processus métier.</p>",
    icon: "layers",
    order: 2,
    featuredImage: null,
    galleryImages: [],
    benefits: [
      "Centralisation sécurisée de vos données",
      "Interface simple favorisant l'adoption des équipes",
      "Architecture évolutive prête à passer à l'échelle",
    ],
    steps: [
      { title: "Audit des processus", desc: "Cartographie de vos flux prioritaires." },
      { title: "Itérations visibles", desc: "Accès permanent aux environnements Dev et Test." },
      { title: "Déploiement sécurisé", desc: "Mise en production sans interruption d'activité." },
    ],
    faq: [],
  },
  {
    id: 3,
    slug: "maintenance-evolution-applicative",
    title: "Maintenance & Évolution Applicative (TMA)",
    excerpt:
      "Maintenance contractualisée à coût prévisible, mises à jour de sécurité et évolutions continues après livraison.",
    content:
      "<p>Chez NAFALLA, la maintenance est contractualisée dès le départ : aucune mauvaise surprise après livraison.</p>",
    icon: "shield-check",
    order: 3,
    featuredImage: null,
    galleryImages: [],
    benefits: [
      "Forfait mensuel ou annuel clair et prévisible",
      "Garantie de correction des bugs après livraison",
      "Interlocuteur technique disponible à Abidjan",
    ],
    steps: [
      { title: "Contrat & SLA clairs", desc: "Engagement sur les délais et le budget." },
      { title: "Monitoring continu", desc: "Surveillance disponibilité et sauvegardes." },
      { title: "Évolutions planifiées", desc: "Déploiement maîtrisé Dev → Test → Prod." },
    ],
    faq: [],
  },
  {
    id: 4,
    slug: "audit-securisation-reprise-projet",
    title: "Audit, Sécurisation & Finalisation de Projets",
    excerpt:
      "Transformez un prototype ou une application générée par IA en produit fiable et sécurisé sans repartir de zéro.",
    content:
      "<p>Nous auditons votre base de code, corrigeons les vulnérabilités critiques et finalisons votre mise en production.</p>",
    icon: "code-2",
    order: 4,
    featuredImage: null,
    galleryImages: [],
    benefits: [
      "Assainissement des fondations sans repartir de zéro",
      "Sécurisation des données et des API",
      "Plan d'action chiffré et priorisé",
    ],
    steps: [
      { title: "Audit flash", desc: "Revue architecture et sécurité." },
      { title: "Plan de fiabilisation", desc: "Corrections classées par priorité." },
      { title: "Mise en production", desc: "Stabilisation et livraison." },
    ],
    faq: [],
  },
];

const FALLBACK_POSTS: WPPost[] = [
  {
    id: 101,
    slug: "maitriser-cout-maintenance-application-sur-mesure-abidjan",
    date: "2026-11-20T09:00:00",
    title:
      "Comment maîtriser le coût et la maintenance d'une application sur mesure à Abidjan",
    excerpt:
      "Budget qui dérive, prestataire injoignable après livraison : voici les 4 règles concrètes pour sécuriser votre investissement digital.",
    content:
      "<p>Définir un périmètre clair, contractualiser la maintenance dès le devis et suivre l'avancement sur des environnements Dev/Test/Prod sont les clés d'un projet digital réussi.</p>",
    authorName: "Équipe NAFALLA",
    featuredImage: null,
    galleryImages: [],
    categories: [FALLBACK_CATEGORIES[2]],
    readingTime: 3,
  },
  {
    id: 102,
    slug: "pourquoi-environnements-dev-test-prod-securisent-vos-projets",
    date: "2026-11-16T09:00:00",
    title:
      "Pourquoi les environnements Dev, Test et Production changent tout pour vos projets digitaux",
    excerpt:
      "Découvrez comment la séparation des environnements et une application de suivi éliminent l'effet tunnel entre deux réunions.",
    content:
      "<p>Séparer Dev, Test et Production offre aux décideurs une visibilité permanente sur leur projet digital.</p>",
    authorName: "Équipe NAFALLA",
    featuredImage: null,
    galleryImages: [],
    categories: [FALLBACK_CATEGORIES[3]],
    readingTime: 2,
  },
  {
    id: 103,
    slug: "digitaliser-ventes-suivi-client-pme-cote-divoire",
    date: "2026-11-12T09:00:00",
    title:
      "Digitaliser les ventes et le suivi client d'une PME : par où commencer sans perturber l'équipe ?",
    excerpt:
      "Passer d'Excel et WhatsApp à un logiciel métier sur mesure demande méthode et pédagogie. Guide pratique en 3 étapes.",
    content:
      "<p>Commencez par le processus le plus chronophage et choisissez une interface simple, mobile-first et accompagnée.</p>",
    authorName: "Équipe NAFALLA",
    featuredImage: null,
    galleryImages: [],
    categories: [FALLBACK_CATEGORIES[0]],
    readingTime: 2,
  },
];

async function wpFetch(path: string, tags: string[] = []): Promise<Response | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${WP_API_URL}${path}`, {
      signal: controller.signal,
      next: { revalidate: 300, tags },
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    return res;
  } catch {
    return null;
  }
}

export async function getPosts(params?: {
  page?: number;
  perPage?: number;
  category?: number;
  search?: string;
}): Promise<PaginatedPosts> {
  const page = params?.page || 1;
  const perPage = params?.perPage || 9;
  const query = new URLSearchParams({
    _embed: "1",
    per_page: String(perPage),
    page: String(page),
  });
  if (params?.category) query.set("categories", String(params.category));
  if (params?.search) query.set("search", params.search);

  const res = await wpFetch(`/posts?${query.toString()}`, ["posts"]);
  if (res) {
    const data = (await res.json()) as RawWPPost[];
    const total = Number(res.headers.get("X-WP-Total") || data.length);
    const totalPages = Number(res.headers.get("X-WP-TotalPages") || 1);
    return {
      posts: data.map(mapPost),
      total,
      totalPages,
      source: "wordpress",
    };
  }

  let filtered = [...FALLBACK_POSTS];
  if (params?.category) {
    filtered = filtered.filter((p) =>
      p.categories.some((c) => c.id === params.category)
    );
  }
  if (params?.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
    );
  }

  return {
    posts: filtered.slice(0, perPage),
    total: filtered.length,
    totalPages: Math.max(1, Math.ceil(filtered.length / perPage)),
    source: "fallback",
  };
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const res = await wpFetch(`/posts?slug=${encodeURIComponent(slug)}&_embed=1`, [
    "posts",
    `post-${slug}`,
  ]);
  if (res) {
    const data = (await res.json()) as RawWPPost[];
    if (data.length > 0) return mapPost(data[0]);
    return null;
  }
  return FALLBACK_POSTS.find((p) => p.slug === slug) || null;
}

export async function getCategories(): Promise<WPCategory[]> {
  const res = await wpFetch("/categories?hide_empty=true&per_page=50", ["posts"]);
  if (res) {
    const data = (await res.json()) as WPCategory[];
    return data.filter((c) => c.slug !== "uncategorized" && c.slug !== "non-classe");
  }
  return FALLBACK_CATEGORIES;
}

export async function getServices(): Promise<{
  services: WPService[];
  source: "wordpress" | "fallback";
}> {
  const res = await wpFetch("/service?_embed=1&per_page=20", ["services"]);
  if (res) {
    const data = (await res.json()) as RawWPService[];
    const mapped = data.map(mapService).sort((a, b) => a.order - b.order);
    if (mapped.length > 0) {
      return { services: mapped, source: "wordpress" };
    }
  }
  return { services: FALLBACK_SERVICES, source: "fallback" };
}

export async function getServiceBySlug(slug: string): Promise<WPService | null> {
  const res = await wpFetch(`/service?slug=${encodeURIComponent(slug)}&_embed=1`, [
    "services",
    `service-${slug}`,
  ]);
  if (res) {
    const data = (await res.json()) as RawWPService[];
    if (data.length > 0) return mapService(data[0]);
    return null;
  }
  return FALLBACK_SERVICES.find((s) => s.slug === slug) || null;
}

export async function getSiteMedia(): Promise<SiteMediaOverrides> {
  const wpOrigin = WP_API_URL.replace(/\/wp-json\/.*$/, "");
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${wpOrigin}/wp-json/naffala/v1/media`, {
      signal: controller.signal,
      next: { revalidate: 300, tags: ["media", "posts", "services"] },
    });
    clearTimeout(timeout);
    if (!res.ok) return {};
    const raw = (await res.json()) as Record<string, string>;
    const mapped: SiteMediaOverrides = {};
    for (const [k, v] of Object.entries(raw || {})) {
      const proxied = rewriteWpMediaUrl(v);
      if (proxied) {
        mapped[k as keyof SiteMediaOverrides] = proxied;
      }
    }
    return mapped;
  } catch {
    return {};
  }
}
