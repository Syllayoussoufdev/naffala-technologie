# PRD : Product Requirements Document

**Produit :** Site vitrine headless + automatisation de prospection pour `[NOM_ENTREPRISE]`
**Version :** 1.0, 24/11/2026
**Documents liés :** `01_CAHIER_DES_CHARGES.md`, `03_ROADMAP.md`

> **Instructions pour l'agent :** respecter les identifiants (EF-xx, US-xx, AC-xx) dans les commits et comptes rendus. Toute valeur `[À DÉFINIR]` provient du branding à venir : utiliser des valeurs par défaut centralisées dans un unique fichier de tokens (voir 6.2) pour qu'un changement de branding ne demande qu'une modification.

---

## 1. Vision produit

> Donner à `[NOM_ENTREPRISE]` une vitrine rapide, crédible et facile à alimenter, et transformer chaque demande client en prospect qualifié, archivé et notifié en moins de 2 minutes, sans coût d'infrastructure.

**Proposition de valeur :**
- Pour les **clients** : trouver rapidement un service de maintenance fiable et être recontacté vite.
- Pour l'**entreprise** : visibilité, crédibilité (blog), et pipeline de prospects automatisé.

## 2. Personas

| Persona | Profil | Besoins | Frustrations |
|---------|--------|---------|--------------|
| **Kouadio, responsable d'usine** | 45 ans, PME à Abidjan, mobile 4G | Dépannage rapide, devis, références | Sites lents, pas de réponse |
| **Aïcha, gestionnaire d'immeuble** | 35 ans, gère plusieurs sites | Contrat de maintenance, preuve de sérieux | Manque d'informations claires |
| **Serge, commercial** | Équipe interne | Savoir tout de suite qui a écrit et pourquoi | Demandes perdues dans les emails |
| **Marie, rédactrice** | Non technique | Publier des actualités simplement | Interfaces complexes |

## 3. Parcours clés

1. **Visiteur → Prospect :** arrive via Google/blog → consulte les services → remplit le formulaire → voit une confirmation.
2. **Prospect → Commercial :** soumission → analyse IA → archivage CRM → alerte Telegram → appel.
3. **Rédactrice → Publication :** écrit dans WordPress → publie → l'article apparaît sur le site → notification équipe.

---

## 4. User stories et critères d'acceptation

### Projet 1 : Site

**US-01 : Découvrir l'entreprise** *(EF-01, EF-02, EF-03)*
En tant que visiteur, je veux voir clairement les services et la crédibilité de l'entreprise dès l'accueil.
- AC-01.1 : l'accueil contient héros, services, chiffres clés, 3 derniers articles, CTA « Demander un devis ».
- AC-01.2 : le CTA est visible sans défilement sur mobile.
- AC-01.3 : chaque service possède sa page détail avec description, bénéfices, CTA.

**US-02 : Lire l'actualité** *(EF-04, EF-05)*
En tant que visiteur, je veux parcourir et rechercher des articles.
- AC-02.1 : liste paginée (9 articles/page), filtre par catégorie, recherche par mot-clé.
- AC-02.2 : page article avec image, auteur, date, temps de lecture, partage, 3 articles liés.
- AC-02.3 : une URL d'article inexistante affiche la page 404 personnalisée.

**US-03 : Envoyer une demande** *(EF-06, EF-07)*
En tant que visiteur, je veux contacter l'entreprise en moins d'une minute.
- AC-03.1 : champs obligatoires : nom, email **ou** téléphone, message ; optionnel : service concerné.
- AC-03.2 : validation côté client **et** serveur avec messages d'erreur clairs en français.
- AC-03.3 : après envoi, message de confirmation ; le formulaire se vide.
- AC-03.4 : case de consentement RGPD/loi 2013-450 obligatoire, lien vers la politique de confidentialité.
- AC-03.5 : anti-spam (champ honeypot + limite de 5 envois/heure/IP).
- AC-03.6 : si le webhook n8n est indisponible, l'utilisateur voit un message d'erreur sympathique et la demande est conservée côté client pour réessai.

**US-04 : Être trouvé sur Google** *(EF-09)*
- AC-04.1 : `<title>` et `meta description` dynamiques par page ; Open Graph ; `sitemap.xml` et `robots.txt` générés.
- AC-04.2 : balisage schema.org `Organization`, `LocalBusiness`, `Article`.

**US-05 : Publier sans développeur** *(EF-10, O2)*
En tant que rédactrice, je veux publier un article depuis WordPress.
- AC-05.1 : l'article publié apparaît sur le site en moins de 5 minutes (ou immédiatement via revalidation).
- AC-05.2 : l'interface WordPress est réduite aux types de contenu utiles (articles, pages, médias).

### Projet 2 : Automatisation

**US-06 : Qualifier automatiquement une demande** *(C-01)*
En tant que commercial, je veux un résumé et une priorité pour chaque demande.
- AC-06.1 : l'IA retourne un JSON valide : `resume`, `priorite` (`Haute|Moyenne|Basse`), `reponse_suggeree`.
- AC-06.2 : le résumé fait au maximum 2 lignes ; la réponse reste professionnelle, en français, sans promesse de prix.
- AC-06.3 : si le JSON est invalide, une nouvelle tentative a lieu ; après 2 échecs, priorité par défaut « Moyenne » et alerte d'erreur.

**US-07 : Archiver dans un CRM** *(C-04)*
- AC-07.1 : une ligne est ajoutée dans `CRM_Prospects` : Date, Nom, Contact, Service, Message, Résumé IA, Priorité, Réponse suggérée, Source, Statut = « À contacter ».
- AC-07.2 : un contact déjà présent n'est pas dupliqué (la ligne existante est mise à jour avec une note « Relance »).

**US-08 : Être alerté instantanément** *(C-02)*
- AC-08.1 : message Telegram < 2 min après soumission.
- AC-08.2 : priorité Haute → préfixe 🔴 URGENT ; sinon 🚀 Nouveau prospect.
- AC-08.3 : le message contient nom, contact, priorité, résumé, lien vers la ligne du CRM.

**US-09 : Ne rien oublier** *(C-05)*
- AC-09.1 : chaque jour ouvré à 8h00 (Africa/Abidjan), un récapitulatif des prospects « À contacter » est envoyé.
- AC-09.2 : aucun message si la liste est vide.

**US-10 : Être prévenu des pannes** *(C-03)*
- AC-10.1 : toute erreur d'exécution déclenche un message Telegram avec nom du workflow, nœud en échec, message d'erreur.

---

## 5. Fonctionnalités priorisées (MoSCoW)

| Priorité | Fonctionnalités |
|----------|-----------------|
| **Must** | Accueil, services, blog (liste + article), contact + webhook, SEO de base, pages légales, WordPress headless + Docker, workflow n8n 4 nœuds, déploiement front |
| **Should** | Revalidation à la demande, branche Urgent, gestion d'erreurs, anti-doublon, page À propos, 404 |
| **Could** | Résumé quotidien, email d'accusé, mode sombre, bouton Telegram flottant, i18n EN |
| **Won't (v1)** | E-commerce, espace client, WhatsApp API, CRM dédié |

---

## 6. Design

### 6.1 Principes
- **Confiance & clarté** : univers professionnel, sobre, orienté preuve (chiffres, certifications, réalisations).
- **Mobile-first**, lisible en plein soleil (bons contrastes), chargement rapide.
- Composants réutilisables, espacement généreux, hiérarchie typographique nette.
- Micro-animations discrètes (respect de `prefers-reduced-motion`).

### 6.2 Design tokens (à remplacer par le branding)

```ts
// src/styles/tokens.ts : SEUL endroit à modifier pour changer le branding
export const brand = {
  name: "[NOM_ENTREPRISE]",
  tagline: "[SLOGAN À DÉFINIR]",
  colors: {
    primary: "#[À DÉFINIR]",     // CTA, liens
    secondary: "#[À DÉFINIR]",
    accent: "#[À DÉFINIR]",      // alertes, badges
    bg: "#FFFFFF",
    surface: "#F5F7FA",
    text: "#1A1F2B",
    muted: "#5B6475",
  },
  fonts: { heading: "[À DÉFINIR]", body: "[À DÉFINIR]" },
  radius: "12px",
  logo: "/brand/logo.svg",
};
```

Ces tokens sont exposés en variables CSS et mappés dans `tailwind.config.ts`.

### 6.3 Pages et sections

| Page | Sections |
|------|----------|
| **Accueil** | Header sticky + CTA · Héros (accroche + CTA + visuel) · Services (cartes) · Chiffres clés · Pourquoi nous · Derniers articles · Témoignages (placeholder) · Bandeau CTA · Footer |
| **Services** | Grille de services ; détail : description, bénéfices, process en étapes, FAQ, CTA |
| **Blog** | Barre de recherche, filtres catégories, grille de cartes, pagination |
| **Article** | Image à la une, titre, méta, contenu, partage, articles liés, CTA |
| **Contact** | Formulaire, coordonnées, carte/adresse, horaires |
| **Légal** | Mentions légales, confidentialité |

### 6.4 Composants UI
`Button`, `Card`, `Badge`, `Container`, `SectionHeading`, `Navbar`, `Footer`, `ServiceCard`, `PostCard`, `Pagination`, `SearchBar`, `ContactForm`, `Toast`, `Skeleton`, `Breadcrumb`.

---

## 7. Architecture technique détaillée

### 7.1 Structure du dépôt (monorepo)

```
/
├── docker-compose.yml          # WordPress + MySQL (+ phpMyAdmin)
├── wordpress/                  # config, mu-plugins (CORS, webhook publish)
├── frontend/                   # Next.js (App Router, TypeScript, Tailwind)
│   └── src/
│       ├── app/
│       │   ├── page.tsx
│       │   ├── services/[slug]/page.tsx
│       │   ├── blog/page.tsx
│       │   ├── blog/[slug]/page.tsx
│       │   ├── contact/page.tsx
│       │   ├── api/contact/route.ts      # validation + proxy vers n8n
│       │   ├── api/revalidate/route.ts   # revalidation à la demande
│       │   ├── sitemap.ts, robots.ts
│       ├── lib/wp.ts                     # client API WordPress
│       ├── components/
│       └── styles/tokens.ts
├── n8n/
│   ├── workflow-prospects.json         # export sans secrets
│   ├── workflow-daily-digest.json
│   ├── workflow-error-handler.json
│   └── workflow-wp-publish.json
└── docs/
```

### 7.2 Variables d'environnement (`.env.example`)

```
# Frontend
WORDPRESS_API_URL=http://localhost:8080/wp-json/wp/v2
NEXT_PUBLIC_SITE_URL=http://localhost:3000
N8N_WEBHOOK_URL=http://localhost:5678/webhook/contact
N8N_WEBHOOK_SECRET=change-me
REVALIDATE_SECRET=change-me

# Docker / WordPress
MYSQL_DATABASE=wordpress
MYSQL_USER=wp
MYSQL_PASSWORD=change-me
MYSQL_ROOT_PASSWORD=change-me
```

### 7.3 Docker Compose (base)

```yaml
services:
  db:
    image: mariadb:11
    restart: unless-stopped
    environment:
      MYSQL_DATABASE: ${MYSQL_DATABASE}
      MYSQL_USER: ${MYSQL_USER}
      MYSQL_PASSWORD: ${MYSQL_PASSWORD}
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD}
    volumes: [db_data:/var/lib/mysql]
  wordpress:
    image: wordpress:latest
    restart: unless-stopped
    depends_on: [db]
    ports: ["8080:80"]
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_NAME: ${MYSQL_DATABASE}
      WORDPRESS_DB_USER: ${MYSQL_USER}
      WORDPRESS_DB_PASSWORD: ${MYSQL_PASSWORD}
    volumes: [wp_data:/var/www/html]
  n8n:
    image: n8nio/n8n
    restart: unless-stopped
    ports: ["5678:5678"]
    environment:
      GENERIC_TIMEZONE: Africa/Abidjan
      TZ: Africa/Abidjan
    volumes: [n8n_data:/home/node/.n8n]
volumes: { db_data: {}, wp_data: {}, n8n_data: {} }
```

### 7.4 Contenu WordPress

- **Types de contenu :** Articles (natifs), Pages, **Services** (Custom Post Type `service` exposé en REST : titre, extrait, contenu, icône, ordre).
- **Taxonomies :** catégories d'articles.
- **Plugins minimaux :** ACF (champs personnalisés, optionnel), plugin SEO léger (optionnel), mu-plugin maison pour : CORS vers le domaine du front, redirection du front WordPress vers le site Next.js, webhook à la publication (`transition_post_status`) vers n8n ou `/api/revalidate`.
- **Sécurité :** changer l'URL/identifiants admin, désactiver l'édition de fichiers, limiter les tentatives de connexion.

### 7.5 Endpoints WordPress utilisés

| Besoin | Endpoint |
|--------|----------|
| Liste d'articles | `GET /posts?_embed&per_page=9&page=N&categories=ID&search=Q` |
| Article | `GET /posts?slug=SLUG&_embed` |
| Catégories | `GET /categories` |
| Services | `GET /service?_embed` |
| Pages | `GET /pages?slug=SLUG` |

Rendu : **ISR** (`revalidate: 300`) + revalidation à la demande par tag (`posts`, `post-{slug}`).

### 7.6 Route `/api/contact` (spécification)

- **Entrée :** `{ nom, contact, service?, message, consentement, website }` (`website` = honeypot, doit être vide).
- **Traitement :** validation (zod), rejet si honeypot rempli ou consentement faux, limitation de débit, puis `POST` vers `N8N_WEBHOOK_URL` avec l'en-tête `x-webhook-secret`.
- **Sortie :** `200 { ok: true }` · `400` validation · `429` limite · `502` n8n indisponible.

---

## 8. Spécification du workflow n8n (Projet 2)

### 8.1 Workflow A : « Prospects » (principal)

```
[Webhook ou Google Sheets Trigger]
        ↓
[Set : normaliser champs] → Nom, Contact, Service, Message, Source, Date
        ↓
[Google Sheets : Lookup (doublon)] ──(existe)──► [Update ligne + note « Relance »]
        ↓ (nouveau)
[Basic LLM Chain + Google Gemini Chat Model] → JSON structuré
        ↓
[Code/Set : parser JSON, valeurs par défaut]
        ↓
[Google Sheets : Append Row → CRM_Prospects]
        ↓
[IF priorite == "Haute"]
   ├─ oui → [Telegram : 🔴 URGENT]
   └─ non → [Telegram : 🚀 Nouveau prospect]
```

**Deux déclencheurs possibles, même suite de traitement :**
- **Google Sheets Trigger** (On Row Added) : pour le Google Form.
- **Webhook** (POST `/webhook/contact`) : pour le formulaire du site Next.js ; vérifier l'en-tête secret.

**Prompt Gemini (à utiliser tel quel, paramétrable) :**

```
Tu es l'assistant commercial de [NOM_ENTREPRISE], société de maintenance à Abidjan.
Voici une demande client :
- Nom : {{ $json.Nom }}
- Service concerné : {{ $json.Service }}
- Besoin : {{ $json.Message }}

Réponds UNIQUEMENT avec un JSON valide, sans texte autour ni balises markdown :
{
  "resume": "résumé du besoin en 2 lignes maximum",
  "priorite": "Haute" | "Moyenne" | "Basse",
  "reponse_suggeree": "réponse courte, professionnelle et chaleureuse en français, proposant un appel, sans annoncer de prix ni de délai ferme"
}

Règles de priorité : Haute = panne/arrêt de production, urgence, sécurité, mot « urgent » ;
Moyenne = demande de devis ou contrat à court terme ; Basse = simple renseignement.
```

**Message Telegram (mode texte simple) :**

```
{{ priorite == "Haute" ? "🔴 URGENT" : "🚀 Nouveau prospect" }} : {{ Nom }}
📞 {{ Contact }}
⚡ Priorité : {{ priorite }}
📝 {{ resume }}
```

### 8.2 Schéma du Google Sheet

| Onglet | Colonnes |
|--------|----------|
| `Réponses` (Google Form) | Horodatage, Nom, Email/Téléphone, Service, Message |
| `CRM_Prospects` | Date, Nom, Contact, Service, Message, Résumé IA, Priorité, Réponse suggérée, Source, Statut (« À contacter » / « Contacté » / « Gagné » / « Perdu »), Notes |

### 8.3 Workflows complémentaires

| Workflow | Déclencheur | Action |
|----------|-------------|--------|
| **B : Résumé quotidien** | Schedule, lun-ven 08:00 | Lire `CRM_Prospects` où Statut = « À contacter », agréger, envoyer sur Telegram (ne rien envoyer si vide) |
| **C : Gestion d'erreurs** | Error Trigger | Telegram : workflow, nœud, message d'erreur, heure |
| **D : Publication WP** | Webhook (appelé par WordPress) | Appeler `/api/revalidate` avec le secret + notifier Telegram « Nouvel article publié : titre + lien » |

### 8.4 Credentials n8n à créer

Google Sheets (OAuth2), Google Gemini (clé AI Studio), Telegram (token BotFather). Chat ID obtenu via @userinfobot. Récupérer les valeurs dans l'interface n8n, jamais dans les exports.

---

## 9. Métriques de succès (KPIs)

| KPI | Cible |
|-----|-------|
| Lighthouse mobile (Perf / SEO / A11y) | ≥ 90 / ≥ 95 / ≥ 90 |
| LCP | < 2,5 s |
| Délai soumission → notification | < 2 min |
| Taux de demandes traitées automatiquement | 100 % |
| Articles publiés | ≥ 2 par mois |
| Taux de conversion visite → formulaire | ≥ 2 % (à mesurer) |
| Coût d'infrastructure | 0 FCFA |

## 10. Mesure et analytique
Option gratuite : Plausible auto-hébergé, ou Google Analytics 4 avec bandeau de consentement. Suivre les événements : `form_submit`, `cta_click`, `post_read`.

## 11. Questions ouvertes (à trancher avec le branding)

1. Quel domaine précis de maintenance (liste des services) ?
2. Nom, logo, palette, typographies, ton ?
3. Adresse, téléphone, horaires, zones d'intervention ?
4. Le commercial veut-il aussi un email en plus de Telegram ?
5. Faut-il un envoi automatique de la réponse IA, ou validation humaine d'abord ? (par défaut : validation humaine)
6. Langue anglaise nécessaire ?
