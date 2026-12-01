# ROADMAP DE DÉVELOPPEMENT

**Projet :** Site headless + automatisation n8n pour `[NOM_ENTREPRISE]`
**Version :** 1.0, 24/11/2026
**Durée estimée :** 6 semaines (rythme partiel, 1 sprint = 1 semaine)
**Documents liés :** `01_CAHIER_DES_CHARGES.md`, `02_PRD.md`

> **Instructions pour l'agent :** exécuter les sprints dans l'ordre. À la fin de chaque sprint : valider la « Definition of Done », livrer un court compte rendu (fait / reste / blocages / hypothèses) et attendre la validation avant de poursuivre si une décision du commanditaire est requise.

---

## 1. Vue d'ensemble

```
Sprint 0  Cadrage & environnement        ████
Sprint 1  WordPress headless + Docker    ░░████
Sprint 2  Front Next.js (base + blog)    ░░░░████
Sprint 3  Pages, contact, SEO            ░░░░░░████
Sprint 4  Automatisation n8n (cœur)      ░░░░░░░░████
Sprint 5  Compléments n8n + intégration  ░░░░░░░░░░████
Sprint 6  Déploiement, recette, docs     ░░░░░░░░░░░░████
```

**Chemin critique :** Sprint 1 (API WordPress accessible) → Sprint 2 (front) → Sprint 3 (formulaire) → Sprint 5 (intégration webhook).
Le Sprint 4 (n8n cœur) est **indépendant** du site et peut être mené en parallèle dès que les credentials sont prêts.

## 2. Jalons

| Jalon | Contenu | Semaine |
|-------|---------|---------|
| **M0** | Dépôt, environnement local, branding reçu | S0 |
| **M1** | WordPress dockerisé + contenu de test accessible via API | S1 |
| **M2** | Blog fonctionnel en local | S2 |
| **M3** | Site complet (pages, contact, SEO) en local | S3 |
| **M4** | Workflow n8n principal opérationnel de bout en bout | S4 |
| **M5** | Site ↔ n8n intégrés, compléments actifs | S5 |
| **M6** | Mise en ligne + recette validée + documentation | S6 |

---

## 3. Détail des sprints

### Sprint 0 : Cadrage et environnement *(≈ 2-3 jours)*

| Tâche | Détail |
|-------|--------|
| T0.1 | Collecter le branding (voir CDC §12) et remplir `tokens.ts` |
| T0.2 | Initialiser le dépôt Git, `.gitignore` (inclure `.env`, exports n8n avec secrets), `.env.example` |
| T0.3 | Installer/vérifier : Docker Desktop, Node.js LTS, Git |
| T0.4 | Créer les comptes gratuits : GitHub, Vercel, Google (AI Studio, Sheets), Telegram (BotFather) |
| T0.5 | **Test précoce de l'hébergeur WordPress gratuit** : créer un WP jetable et vérifier que `GET /wp-json/wp/v2/posts` répond à une requête serveur (pas seulement navigateur). Décider A / B / C (CDC §5.5) |

**DoD :** dépôt prêt, comptes créés, décision d'hébergement WordPress documentée.

---

### Sprint 1 : WordPress headless *(Projet 1)*

| Tâche | Détail | Ref |
|-------|--------|-----|
| T1.1 | `docker-compose.yml` (WordPress + MariaDB) ; `docker compose up` fonctionnel | ENF-07 |
| T1.2 | Installation WordPress, permaliens « Titre de la publication » | n/a |
| T1.3 | Custom Post Type `service` exposé en REST (mu-plugin) | EF-02 |
| T1.4 | Catégories, 5 articles de test, 4 services de test, images à la une | n/a |
| T1.5 | mu-plugin : CORS vers le domaine du front, redirection du front WP vers Next.js | ENF-05 |
| T1.6 | mu-plugin : webhook à la publication (vers `/api/revalidate` ou n8n) | EF-10 |
| T1.7 | Durcissement : accès admin, désactivation édition fichiers, plugins minimaux | ENF-05 |

**DoD :** `http://localhost:8080/wp-json/wp/v2/posts?_embed` renvoie les articles de test ; le CPT `service` est lisible.

---

### Sprint 2 : Front Next.js, base et blog

| Tâche | Détail | Ref |
|-------|--------|-----|
| T2.1 | Init Next.js (App Router, TS, Tailwind, ESLint/Prettier) | ENF-06 |
| T2.2 | Tokens de design + variables CSS + config Tailwind | PRD §6.2 |
| T2.3 | Composants de base : `Button`, `Card`, `Container`, `Navbar`, `Footer`, `Badge` | PRD §6.4 |
| T2.4 | Client API `lib/wp.ts` typé (posts, catégories, services, pages) avec gestion d'erreurs | n/a |
| T2.5 | Page Blog (liste, pagination, filtre catégories, recherche) en ISR | EF-04 |
| T2.6 | Page Article (contenu sanitisé, méta, articles liés, partage) | EF-05 |
| T2.7 | États `loading`, `error`, `not-found` | EF-12 |

**DoD :** le blog affiche les articles WordPress en local ; ajout d'un article dans WP → visible sur le site après revalidation.

---

### Sprint 3 : Pages, contact et SEO

| Tâche | Détail | Ref |
|-------|--------|-----|
| T3.1 | Page d'accueil (héros, services, chiffres, derniers articles, CTA) | EF-01 |
| T3.2 | Pages Services (liste + détail) | EF-02 |
| T3.3 | Pages À propos, mentions légales, confidentialité | EF-03, EF-11 |
| T3.4 | Formulaire de contact : UI, validation zod, honeypot, consentement | EF-06 |
| T3.5 | Route `/api/contact` : validation serveur, limitation de débit, proxy vers n8n (mockable en attendant le Sprint 4) | EF-07 |
| T3.6 | SEO : métadonnées dynamiques, Open Graph, `sitemap.ts`, `robots.ts`, JSON-LD | EF-09 |
| T3.7 | Route `/api/revalidate` sécurisée par secret | EF-10 |
| T3.8 | Optimisations : `next/image`, polices optimisées, audit Lighthouse mobile | ENF-01/02 |

**DoD :** site complet en local, Lighthouse mobile ≥ 90, formulaire envoie vers un webhook de test.

---

### Sprint 4 : Automatisation n8n, cœur *(Projet 2, parallélisable)*

| Tâche | Détail | Ref |
|-------|--------|-----|
| T4.1 | Lancer n8n (`npx n8n` ou Docker) | CDC §6.4 |
| T4.2 | Créer le Google Form + Google Sheet (onglets `Réponses`, `CRM_Prospects`) | PRD §8.2 |
| T4.3 | Obtenir la clé Gemini (AI Studio) ; créer le bot Telegram (@BotFather) et récupérer le Chat ID (@userinfobot) | PRD §8.4 |
| T4.4 | Configurer les credentials n8n (Google, Gemini, Telegram) | ENF-N2 |
| T4.5 | **Nœud 1 :** `Google Sheets Trigger` (On Row Added) | US-06 |
| T4.6 | **Nœud 2 :** `Basic LLM Chain` + `Google Gemini Chat Model` avec le prompt du PRD §8.1 (sortie JSON) | US-06 |
| T4.7 | **Nœud 3 :** `Google Sheets` Append Row vers `CRM_Prospects` (statut « À contacter ») | US-07 |
| T4.8 | **Nœud 4 :** `Telegram` Send Message | US-08 |
| T4.9 | Tests : 5 cas (urgent, devis, simple question, message vide, message très long) | n/a |
| T4.10 | Export JSON du workflow (sans secrets) dans `/n8n` | ENF-N3 |

**DoD :** une nouvelle ligne dans le Google Sheet produit une ligne CRM et une notification Telegram en < 2 min.

---

### Sprint 5 : Compléments n8n et intégration

| Tâche | Détail | Ref |
|-------|--------|-----|
| T5.1 | Ajouter le déclencheur `Webhook` (POST `/webhook/contact`) avec vérification du secret, même suite de traitement | EF-07 |
| T5.2 | Exposer le webhook : Cloudflare Tunnel (ou `n8n start --tunnel` pour test) | CDC §6.4 |
| T5.3 | Branche `IF` priorité Haute → 🔴 URGENT | US-08 |
| T5.4 | Anti-doublon (lookup avant ajout) | US-07 |
| T5.5 | Workflow C : `Error Trigger` → Telegram | US-10 |
| T5.6 | Workflow B : résumé quotidien 08:00 (Africa/Abidjan) | US-09 |
| T5.7 | Workflow D : publication WordPress → revalidation Next.js + Telegram | C-06 |
| T5.8 | *(Optionnel)* Email d'accusé via Gmail, avec validation humaine | C-07 |
| T5.9 | Test d'intégration complet : formulaire du site → n8n → IA → CRM → Telegram | n/a |

**DoD :** les 4 workflows fonctionnent ; le test d'intégration passe ; une erreur volontaire déclenche l'alerte.

---

### Sprint 6 : Déploiement, recette, documentation

| Tâche | Détail | Ref |
|-------|--------|-----|
| T6.1 | Déployer le backend WordPress (option retenue au Sprint 0) | CDC §5.5 |
| T6.2 | Déployer le front sur Vercel, configurer les variables d'environnement | O1 |
| T6.3 | Configurer le webhook WordPress de production vers le front | EF-10 |
| T6.4 | Remplacer les URLs locales (`localhost`) par les URLs de production | n/a |
| T6.5 | Recette complète (checklist CDC §11) | CDC §11 |
| T6.6 | Audit Lighthouse / accessibilité en production | ENF-01/04 |
| T6.7 | Rédiger : guide rédacteur, guide commercial, guide d'exploitation (sauvegardes, mises à jour, dépannage) | L7, L8 |
| T6.8 | Sauvegarde : export DB WordPress + export workflows n8n | n/a |
| T6.9 | Revue de sécurité : secrets, accès, CORS, rate limit | ENF-05 |

**DoD :** site public en HTTPS, recette signée, documentation livrée.

---

## 4. Dépendances

| Tâche | Dépend de |
|-------|-----------|
| Sprint 2 | API WordPress opérationnelle (T1.1-T1.4) |
| T3.5 | Webhook n8n disponible (sinon mock) |
| T5.1-T5.2 | Workflow principal (Sprint 4) + front (T3.5) |
| T5.7 | T1.6 + T3.7 |
| T6.1 | Décision d'hébergement (T0.5) |
| Branding final | Bloque seulement les visuels finaux (Sprints 2-3 utilisent des valeurs par défaut) |

## 5. Registre des risques

| # | Risque | Probabilité | Impact | Plan B | Échéance de décision |
|---|--------|-------------|--------|--------|----------------------|
| R1 | Hébergeur WP gratuit bloque l'API | Moyenne | Élevé | Docker + Cloudflare Tunnel, ou export JSON statique au build | S0 (T0.5) |
| R2 | Quota Gemini gratuit atteint | Faible | Moyen | Retry + alerte ; priorité « Moyenne » par défaut | S4 |
| R3 | n8n local éteint, webhook injoignable | Moyenne | Moyen | File d'attente côté formulaire (réessai) ; PC allumé en horaires ouvrés ; étudier un hébergement gratuit | S5 |
| R4 | Sortie IA non conforme (JSON invalide) | Moyenne | Faible | Parsing défensif + retry + valeurs par défaut | S4 |
| R5 | Spam sur le formulaire | Moyenne | Moyen | Honeypot + rate limit + secret webhook | S3 |
| R6 | Branding reçu tardivement | Moyenne | Faible | Tokens centralisés, valeurs par défaut | S0 |
| R7 | Changement des offres gratuites | Faible | Moyen | Architecture portable (Docker), pas de verrouillage | continu |
| R8 | Dérive du périmètre | Moyenne | Moyen | MoSCoW du PRD ; tout ajout passe par validation | continu |

## 6. Definition of Done (globale)

Une tâche est terminée quand :
- [ ] Le code compile, passe lint et vérification de types.
- [ ] Les critères d'acceptation correspondants (PRD) sont validés.
- [ ] Aucune clé/secret dans le dépôt.
- [ ] Le README ou la documentation est à jour.
- [ ] Testé sur mobile (viewport 375 px) pour toute tâche front.
- [ ] Le commit référence l'ID (ex. `feat(blog): pagination [EF-04, T2.5]`).

## 7. Après la v1 (backlog)

- Version anglaise (i18n)
- Réponse automatique par email après validation
- Tableau de bord de suivi des prospects (Looker Studio sur Google Sheets)
- Bot Telegram interactif (changer le statut d'un prospect depuis Telegram)
- Newsletter alimentée par le blog
- Migration n8n vers un hébergement gratuit permanent
- Personnalisation poussée du design selon le branding final

## 8. Prochaines actions immédiates

1. **Commanditaire :** envoyer le branding (nom, logo, couleurs, polices, services, coordonnées).
2. **Agent :** démarrer le Sprint 0, en commençant par le test de l'hébergeur WordPress gratuit (T0.5).
3. **Commanditaire :** créer les comptes gratuits (GitHub, Vercel, Google AI Studio, Telegram BotFather).
