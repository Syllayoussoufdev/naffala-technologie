# DOSSIER DESCRIPTIF DES 3 PROJETS — NAFALLA TECHNOLOGIE

**Porteur du projet :** Sylla Youssouf · Projet 15 · SIMPLON CI – GIZ Digital Creator 2026  
**Marque :** NAFALLA (*« aboutissement »* en langue malinké) — **NAFALLA Technologie**  
**Signature :** *« Construire aujourd'hui, innover demain »* · *« NAFALLA. Jusqu'à l'aboutissement. »*  
**Date :** 24/11/2026

---

## 1. Vision d'ensemble de l'écosystème NAFALLA

Pour répondre aux **3 freins majeurs** des entreprises établies en Côte d'Ivoire (coûts qui dérivent, maintenance imprévisible après livraison et manque de visibilité pendant le projet), l'écosystème numérique de **NAFALLA Technologie** s'articule autour de **3 projets complémentaires**, conçus avec une exigence de coût d'infrastructure nul (**0 FCFA** en v1) et une identité visuelle unifiée (**Palette C Équilibre** : `#1E63D6`, `#0B1F68`, `#06B6D4`, `#F97316` · **Montserrat** & **Montserrat Alternates**).

```
┌────────────────────────────────────────────────────────────────────────────┐
│                        ÉCOSYSTÈME NAFALLA TECHNOLOGIE                      │
├───────────────────────────┬──────────────────────────┬─────────────────────┤
│ PROJET 1                  │ PROJET 2                 │ PROJET 3            │
│ Vitrine, Blog & IA        │ Automatisation CRM       │ App Suivi de Projet │
│                           │                          │ (Différenciateur)   │
│ WordPress Headless (CMS)  │ n8n (Docker)             │ Maquette & Prototype│
│ + Next.js App Router      │ + Gemini AI (JSON)       │ Figma / Web         │
│ + Chatbot IA NAFALLA      │ + Google Sheets CRM      │ Environnements :    │
│ + Framer Motion           │ + WhatsApp Evolution API │ Dev · Test · Prod   │
└─────────────┬─────────────┴────────────┬─────────────┴─────────────────────┘
              │ POST /api/contact        │ Alertes WhatsApp (+225 01 53 66 33 58)
              └──────────────────────────► Qualification < 2 min
```

---

## 2. PROJET 1 — Site Vitrine & Blog Headless + Chatbot IA

### Objectif
Offrir à **NAFALLA Technologie** une présence web moderne, rapide (adaptée aux connexions mobiles 4G en Côte d'Ivoire), crédible auprès des dirigeants de PME, banques et assurances, et **100 % autonome côté rédaction**.

### Architecture & Stack technique
- **Back-office CMS :** WordPress dockerisé (MariaDB 11 + mu-plugin `naffala-headless.php`), Custom Post Type `service` exposé en REST API (`/wp-json/wp/v2/service`), CORS configuré, XML-RPC désactivé, webhook automatique à la publication.
- **Frontend :** Next.js 15 (App Router, TypeScript strict, Tailwind CSS), animations fluides **Framer Motion**, rendu **ISR** (`revalidate: 300`) + revalidation instantanée à la demande (`/api/revalidate`).
- **Assistant IA intégré :** Chatbot flottant (`NaffalaChatbot.tsx` + `/api/chat`), prêt pour Google Gemini avec moteur de réponses intégré de repli.
- **Conformité & Performance :** Loi ivoirienne n° 2013-450 (consentement formulaire + politique de confidentialité), anti-spam (honeypot + rate-limit 5/h/IP), SEO complet (`sitemap.xml`, `robots.txt`, JSON-LD `Organization` & `Article`), JS initial `< 165 kB`.

### Pages & Contenus livrés
1. **Accueil (`/`)** : Hero « Construire aujourd'hui, innover demain », visuels africains modernes sur mesure, marquee technologique, démonstrateur interactif **Dev / Test / Prod**, 4 services dynamiques, vitrine sombre, méthode en 4 étapes, 3 derniers articles, FAQ accordéon.
2. **Services (`/services` & `/services/[slug]`)** : 4 pôles ESN (*Applications Mobiles sur Mesure*, *SaaS & Logiciels Métier*, *Maintenance & TMA*, *Audit & Finalisation IA*), comparatif des 3 modes d'engagement et secteurs accompagnés.
3. **Blog (`/blog` & `/blog/[slug]`)** : 7 articles publiés dans WordPress (dont *Simplon Côte d'Ivoire* et *L'IA en développement logiciel*), article à la une, filtres par catégorie, recherche, pagination et partage social.
4. **À propos (`/a-propos`)** : Histoire malinké, mission, vision à 5 ans, 3 cibles (PME, Responsables Digitaux, Fondateurs solo), 5 piliers (*Fiabilité, Transparence, Agilité, Accompagnement, Accessibilité*) et posture de marque.
5. **Contact (`/contact`) & Légales (`/mentions-legales`, `/confidentialite`)** : Formulaire connecté à n8n, bouton WhatsApp direct (`+225 01 53 66 33 58`) et parcours d'échange en 3 étapes.

---

## 3. PROJET 2 — Automatisation Prospection & Notifications WhatsApp (n8n + Evolution API)

### Objectif
Supprimer toute saisie manuelle entre la soumission d'une demande client (formulaire du site ou Google Form) et l'alerte commerciale sur **WhatsApp** (`+225 01 53 66 33 58`), avec qualification automatique par IA en **moins de 2 minutes**.

### Architecture & Stack technique (100 % gratuite, auto-hébergée Docker)
- **Orchestrateur :** `n8n` (fuseau `Africa/Abidjan`, port `5678`).
- **Passerelle WhatsApp :** **Evolution API v2.3.8** (PostgreSQL 16 + Redis 7, port `8085`), instance `naffala` connectée par simple QR code WhatsApp (zéro coût par message, zéro validation Meta Business).
- **IA de qualification :** **Google Gemini 2.0 Flash** (clé gratuite Google AI Studio) renvoyant un JSON strict (`resume`, `priorite`, `reponse_suggeree`).
- **CRM léger :** **Google Sheets** (`Réponses` + `CRM_Prospects`).

### Les 4 workflows livrés (`/n8n`)
| Workflow | Fichier | Rôle |
|----------|---------|------|
| **A — Prospects** | `workflow-prospects.json` | Webhook site + Google Sheets Trigger → normalisation → anti-doublon CRM → analyse IA Gemini → archivage `CRM_Prospects` → alerte WhatsApp `🔴 URGENT` ou `🚀 Nouveau prospect` |
| **B — Résumé quotidien** | `workflow-daily-digest.json` | Chaque jour ouvré à 08h00 (Abidjan), envoie sur WhatsApp la liste des prospects au statut « À contacter » |
| **C — Gestion d'erreurs** | `workflow-error-handler.json` | `Error Trigger` → alerte WhatsApp immédiate en cas d'incident technique |
| **D — Publication WP** | `workflow-wp-publish.json` | À la publication d'un article WordPress → appelle `/api/revalidate` sur Next.js + notifie l'équipe sur WhatsApp |

---

## 4. PROJET 3 — Application de Suivi de Projet Client (Différenciateur NAFALLA)

### Objectif
Matérialiser le **différenciateur stratégique** de NAFALLA Technologie présenté en soutenance : permettre aux dirigeants de PME et responsables digitaux (banques, assurances) de **suivre l'avancement réel de leur projet en continu**, sans dépendre uniquement des réunions hebdomadaires.

### Fonctionnalités clés de la maquette / prototype
1. **Vue multi-environnements (`Dev` · `Test / Staging` · `Production`)** :
   - Indicateur temps réel de la version déployée, du statut de santé et du lien de prévisualisation directe pour chaque environnement.
2. **Suivi des sprints & jalons** :
   - Barre de progression globale, liste des livrables par sprint avec statuts (*Validé*, *En recette client*, *En cours*), et historique des livraisons.
3. **Validation client en 1 clic & Suivi TMA** :
   - Bouton de validation de recette sur l'environnement `Test`, ouverture de ticket maintenance (TMA) avec suivi du SLA, et transparence budgétaire (budget consommé vs budget figé).
4. **Synchronisation WhatsApp** :
   - Notification automatique sur le WhatsApp du client à chaque passage en environnement `Test` ou mise en `Production`.

### Livrables Design & Figma (`/docs/maquettes`)
- `naffala-site-desktop-figma.svg` : Maquette vectorielle complète du site web (importable directement dans Figma par glisser-déposer, calques & textes éditables).
- `naffala-tracker-app-figma.svg` : Maquette vectorielle Desktop + Mobile de l'Application de Suivi de Projet (importable directement dans Figma).
- `naffala-figma-tokens.json` : Design Tokens officiels (Palette C Équilibre, typographies Montserrat, rayons) au format W3C / *Tokens Studio for Figma*.
- `PROMPT_GOOGLE_STITCH.md` : Prompts prêts à coller dans **Google Stitch** (`stitch.withgoogle.com`) pour générer des variantes et exporter vers Figma en 1 clic.
