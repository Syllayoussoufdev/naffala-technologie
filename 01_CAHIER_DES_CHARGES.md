# CAHIER DES CHARGES

**Entreprise (fictive) :** `[NOM_ENTREPRISE]`, société de services de maintenance
**Version :** 1.0, 24/11/2026
**Statut :** Brouillon, en attente du branding
**Destinataire :** Antigravity (agent de développement)

> **Instructions pour l'agent :** ce document définit le QUOI et le POURQUOI. Le PRD (`02_PRD.md`) détaille le COMMENT fonctionnel et le design. La roadmap (`03_ROADMAP.md`) définit l'ORDRE d'exécution. En cas de doute, appliquer les hypothèses listées en section 9 et les signaler dans le compte rendu.

---

## 1. Contexte

`[NOM_ENTREPRISE]` est une entreprise fictive de services de maintenance (`[domaine : industrielle / informatique / bâtiment / multi-services, À DÉFINIR]`) basée à Abidjan, Côte d'Ivoire. Elle souhaite :

1. Une **vitrine web moderne** avec un **blog d'actualités**, facile à alimenter par une équipe non technique.
2. Une **automatisation de la gestion des demandes clients** : de la réception d'un formulaire à l'alerte instantanée du commercial, sans saisie manuelle.

Les deux projets sont complémentaires : le formulaire de contact du site (Projet 1) alimente le workflow n8n (Projet 2).

## 2. Objectifs

| # | Objectif | Indicateur de réussite |
|---|----------|------------------------|
| O1 | Présence web professionnelle et réactive | Site en ligne, score Lighthouse ≥ 90 (performance, SEO, accessibilité) |
| O2 | Autonomie éditoriale | Un rédacteur publie un article en < 5 min depuis WordPress sans développeur |
| O3 | Traitement automatique des demandes | 100 % des demandes archivées + analysées sans intervention |
| O4 | Réactivité commerciale | Notification Telegram < 2 min après soumission du formulaire |
| O5 | Coût d'infrastructure nul | 0 FCFA d'abonnement (offres gratuites uniquement) |

## 3. Périmètre

### Inclus
- **Projet 1 :** site WordPress headless (back-office CMS) + front Next.js + blog + formulaire de contact + hébergement gratuit + dockerisation.
- **Projet 2 :** workflow n8n (déclencheur, analyse IA Gemini, archivage Google Sheets, notification Telegram) + compléments (voir 6.2).

### Exclus (version 1)
- E-commerce, paiement en ligne, espace client authentifié.
- Application mobile native.
- Intégration WhatsApp Business API (remplacée par Telegram : gratuit et simple).
- CRM dédié (Google Sheets fait office de CRM léger).

## 4. Parties prenantes

| Rôle | Responsabilité |
|------|----------------|
| Commanditaire / Product Owner | Valide le périmètre, fournit le branding |
| Agent de dev (Antigravity) | Développe, configure, documente |
| Rédacteur | Publie les articles via WordPress |
| Commercial | Reçoit les alertes et traite les prospects |

---

## 5. PROJET 1 : Site WordPress headless + Next.js

### 5.1 Architecture cible

```
┌──────────────────┐   REST API (JSON)   ┌─────────────────────┐
│  WordPress (CMS) │ ◄────────────────── │  Next.js (Frontend) │
│  Backend headless│                     │  App Router, ISR    │
│  + MySQL         │ ── webhook publish ─►  /api/revalidate    │
└──────────────────┘                     └─────────┬───────────┘
        ▲ Docker (dev)                             │ POST /api/contact
        │                                          ▼
   Hébergement gratuit                     n8n webhook (Projet 2)
```

### 5.2 Exigences fonctionnelles

| ID | Exigence | Priorité |
|----|----------|----------|
| EF-01 | Page d'accueil : héros, services, chiffres clés, derniers articles, appel à l'action | Must |
| EF-02 | Pages « Services » (liste + détail par service) | Must |
| EF-03 | Page « À propos » (histoire, équipe, valeurs) | Should |
| EF-04 | Blog : liste paginée, page article, catégories, recherche | Must |
| EF-05 | Article : image à la une, auteur, date, temps de lecture, partage social, articles liés | Must |
| EF-06 | Page « Contact » : formulaire (nom, email/téléphone, service concerné, message) avec validation | Must |
| EF-07 | Envoi du formulaire vers le webhook n8n, avec message de confirmation à l'utilisateur | Must |
| EF-08 | Bouton d'appel / lien Telegram flottant (contact rapide) | Could |
| EF-09 | SEO : métadonnées dynamiques, Open Graph, sitemap.xml, robots.txt, balisage schema.org | Must |
| EF-10 | Revalidation à la demande du cache Next.js à la publication d'un article | Should |
| EF-11 | Pages légales (mentions légales, confidentialité) | Must |
| EF-12 | Page 404 personnalisée et gestion des états de chargement/erreur | Should |
| EF-13 | Mode sombre | Could |

### 5.3 Exigences non fonctionnelles

| ID | Exigence |
|----|----------|
| ENF-01 | **Performance :** Lighthouse ≥ 90 ; LCP < 2,5 s ; images optimisées (`next/image`, WebP/AVIF) |
| ENF-02 | **Connexion limitée (contexte Afrique de l'Ouest) :** pages légères (< 200 Ko JS initial si possible), génération statique/ISR, pas de dépendances lourdes |
| ENF-03 | **Responsive :** mobile-first (trafic majoritairement mobile) |
| ENF-04 | **Accessibilité :** WCAG 2.1 AA (contrastes, navigation clavier, alt) |
| ENF-05 | **Sécurité :** HTTPS, variables d'environnement pour les secrets, validation serveur du formulaire, anti-spam (honeypot + limitation de débit), WordPress durci (accès admin protégé, plugins minimaux) |
| ENF-06 | **Maintenabilité :** TypeScript, ESLint/Prettier, README, `.env.example` |
| ENF-07 | **Reproductibilité :** environnement local complet lancé par `docker compose up` |
| ENF-08 | **Langue :** français (structure prête pour l'anglais via i18n, optionnel) |
| ENF-09 | **Disponibilité :** le front reste en ligne même si le backend WP est indisponible (pages en cache statique) |

### 5.4 Choix techniques imposés

- **Back-office :** WordPress (dernière version stable), API REST native (WPGraphQL optionnel, plugin à installer). Thème minimal (headless).
- **Front :** Next.js (App Router) + TypeScript + Tailwind CSS.
- **Conteneurisation :** Docker + Docker Compose (WordPress, MySQL/MariaDB, phpMyAdmin optionnel).
- **Hébergement gratuit :** voir 5.5.

### 5.5 Hébergement gratuit (à valider au moment du déploiement)

> ⚠️ Les offres gratuites changent souvent : vérifier les conditions actuelles avant de s'engager.

| Composant | Option recommandée | Alternatives | Remarques |
|-----------|--------------------|--------------|-----------|
| **Front Next.js** | **Vercel** (offre Hobby, gratuite) | Netlify, Cloudflare Pages | Déploiement Git automatique, ISR supporté, HTTPS inclus |
| **Backend WordPress** (production) | **Option A :** hébergeur PHP/MySQL gratuit type InfinityFree | **Option B :** WordPress en Docker sur le PC + Cloudflare Tunnel (gratuit). **Option C :** WordPress.com gratuit (lecture via l'API publique, plugins limités) | Option A : certains hébergeurs gratuits bloquent les requêtes serveur-à-serveur avec une protection anti-bot, **à tester dès la phase 1** |
| **Développement local** | **Docker Compose** | n/a | Reproductible, aucune dépendance externe |

**Stratégie de repli :** si l'hébergement WordPress gratuit bloque l'API REST, basculer sur l'option B (Docker + tunnel) pour la démonstration, ou exporter le contenu en JSON statique consommé par Next.js au build.

---

## 6. PROJET 2 : Automatisation n8n

### 6.1 Workflow principal : « Traitement des demandes clients »

**Stack (100 % gratuite) :** n8n (auto-hébergé), Google Forms/Sheets, Webhook, Google Gemini API (clé gratuite via Google AI Studio), Telegram Bot.

| Étape | Nœud n8n | Rôle |
|-------|----------|------|
| 1 | `Google Sheets Trigger` (On Row Added) **ou** `Webhook` | Déclenche à chaque nouvelle demande (Google Form ou formulaire du site Next.js) |
| 2 | `Basic LLM Chain` + sous-nœud `Google Gemini Chat Model` | Résume le besoin en 2 lignes, estime la priorité (Haute/Moyenne/Basse), rédige une réponse courte et professionnelle proposant un appel |
| 3 | `Google Sheets` (Append Row, onglet `CRM_Prospects`) | Archive : Date, Nom, Email/Téléphone, Résumé IA, Priorité, Statut = « À contacter » |
| 4 | `Telegram` (Send a text message) | Notifie le commercial : « 🚀 Nouveau prospect : {{Nom}} (Priorité {{priorité}}) + résumé » |

### 6.2 Compléments ajoutés (valeur ajoutée, toujours gratuits)

| ID | Complément | Intérêt |
|----|-----------|---------|
| C-01 | **Sortie IA structurée (JSON)** : nom, résumé, priorité, réponse suggérée | Évite de parser du texte libre ; fiabilise le mappage vers Sheets |
| C-02 | **Branche conditionnelle (nœud `IF`/`Switch`)** : priorité Haute → alerte Telegram distincte (🔴 URGENT) | Réactivité sur les demandes critiques |
| C-03 | **Gestion d'erreurs** : workflow `Error Trigger` qui notifie par Telegram en cas d'échec (quota Gemini, API Sheets) | Aucune demande perdue en silence |
| C-04 | **Anti-doublon** : vérification de l'email/téléphone avant ajout dans le CRM | Données propres |
| C-05 | **Résumé quotidien** (`Schedule Trigger`, 8h00 heure d'Abidjan) : liste des prospects « À contacter » envoyée sur Telegram | Aucun prospect oublié |
| C-06 | **Webhook de publication WordPress** : à la publication d'un article, appel de `/api/revalidate` (Next.js) + notification Telegram | Relie les deux projets |
| C-07 | **Accusé de réception par email** (nœud Gmail, optionnel) avec la réponse générée, **après validation humaine** | Image professionnelle sans risque de réponse IA erronée |

### 6.3 Exigences non fonctionnelles du workflow

| ID | Exigence |
|----|----------|
| ENF-N1 | Temps de traitement bout en bout < 2 min |
| ENF-N2 | Secrets (clé Gemini, token Telegram, OAuth Google) stockés dans les **credentials n8n**, jamais dans le code ni dans les exports |
| ENF-N3 | Workflows exportés en JSON et versionnés dans le dépôt (sans secrets) |
| ENF-N4 | Respect des quotas gratuits (Gemini, Google Sheets) ; gestion du dépassement (retry + alerte) |
| ENF-N5 | Données personnelles : minimisation (champs strictement nécessaires), accès restreint au Sheet |

### 6.4 Lancement de n8n

```bash
# Option rapide (Node.js requis)
npx n8n

# Option Docker (recommandée, persistante)
docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n n8nio/n8n
```

**Limite à connaître :** n8n local ne fonctionne que lorsque le PC est allumé. Pour qu'un Webhook soit joignable depuis Internet (formulaire Next.js en production), prévoir `n8n start --tunnel` (usage test) ou un **Cloudflare Tunnel** (gratuit). Le déclencheur `Google Sheets Trigger` fonctionne par interrogation périodique et ne nécessite pas d'URL publique.

---

## 7. Contraintes générales

- **Budget :** 0 FCFA (offres gratuites uniquement).
- **Délais :** voir roadmap (≈ 6 semaines à rythme partiel).
- **Équipe :** 1 commanditaire + agent IA.
- **Réglementation :** protection des données personnelles (loi ivoirienne n° 2013-450 relative à la protection des données à caractère personnel) : mention de consentement sur le formulaire, politique de confidentialité.
- **Connectivité :** optimisation poids des pages et tolérance aux connexions instables.

## 8. Livrables

| # | Livrable | Format |
|---|----------|--------|
| L1 | Dépôt Git du front Next.js | Code + README |
| L2 | `docker-compose.yml` WordPress + DB | Fichier + guide |
| L3 | Thème/config WordPress headless + plugins listés | Config documentée |
| L4 | Site déployé (URL publique) | En ligne |
| L5 | Workflows n8n exportés | JSON (sans secrets) |
| L6 | Google Sheet modèle (onglets `Réponses`, `CRM_Prospects`) | Lien/structure |
| L7 | Guide d'utilisation (rédacteur + commercial) | Markdown |
| L8 | Guide d'exploitation (déploiement, sauvegarde, dépannage) | Markdown |

## 9. Hypothèses (à confirmer)

1. Le domaine d'activité exact de maintenance sera précisé avec le branding.
2. Pas de nom de domaine payant : utilisation des sous-domaines gratuits (`*.vercel.app`).
3. REST API WordPress utilisée par défaut (pas de dépendance à WPGraphQL).
4. Le CRM Google Sheets est suffisant pour la v1.
5. Une seule langue (français) en v1.
6. Les réponses générées par l'IA sont des **brouillons** validés par un humain avant envoi au client.

## 10. Risques principaux

| Risque | Impact | Mitigation |
|--------|--------|------------|
| Hébergeur WP gratuit bloque l'API REST | Élevé | Test précoce ; repli Docker + tunnel ou export statique |
| Quotas gratuits Gemini/Sheets dépassés | Moyen | Retry, alerte d'erreur, faible volume attendu |
| n8n local éteint | Moyen | Cloudflare Tunnel + PC allumé en horaires ouvrés, ou hébergement gratuit à étudier |
| Spam sur le formulaire | Moyen | Honeypot, limitation de débit, validation serveur |
| Fuite de secrets | Élevé | `.env`, credentials n8n, `.gitignore` strict |

## 11. Critères de recette

- [ ] Site accessible en HTTPS, Lighthouse ≥ 90 sur mobile
- [ ] Un article publié dans WordPress apparaît sur le site (≤ 5 min ou revalidation immédiate)
- [ ] Une soumission du formulaire crée une ligne CRM, une analyse IA et une notification Telegram
- [ ] Une demande « Haute » déclenche l'alerte URGENT
- [ ] Une erreur volontaire (clé invalide) déclenche la notification d'erreur
- [ ] Aucun secret dans le dépôt
- [ ] Documentation complète livrée

## 12. Éléments attendus du commanditaire (branding)

`[NOM_ENTREPRISE]` · slogan · logo (SVG/PNG) · palette de couleurs · typographies · ton éditorial · liste des services · coordonnées · réseaux sociaux · photos/illustrations · textes « À propos » · mentions légales.
