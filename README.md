# NAFALLA Technologie — Site Headless + Automatisation n8n & Evolution API

Monorepo regroupant les deux projets :

1. **Projet 1 — Vitrine & Blog Headless :** WordPress (back-office CMS dockerisé + CPT `service` + mu-plugin CORS/webhook) + Frontend Next.js (App Router, TypeScript, Tailwind CSS, Framer Motion, ISR, SEO, formulaire de contact).
2. **Projet 2 — Automatisation n8n + WhatsApp (Evolution API) :**
   - Stack Docker complète : **n8n** (`5678`) + **Evolution API v2** (`8085`, PostgreSQL + Redis).
   - 4 workflows prêts à importer dans `/n8n` (qualification IA Gemini, anti-doublon CRM Google Sheets, alertes WhatsApp urgentes via Evolution API, résumé quotidien 08h00 Abidjan, gestion d'erreurs, revalidation WordPress).

## Démarrage rapide (local)

```bash
# 1. Copier et configurer les variables d'environnement
cp .env.example .env
# -> Renseigner WHATSAPP_COMMERCIAL_NUMBER (format 225XXXXXXXXXX)

# 2. Lancer toute la stack Docker (MariaDB, WordPress, Evolution API + PG + Redis, n8n)
docker compose up -d

# 3. Lancer le front Next.js
cd frontend
npm install
npm run dev
```

## Connexion WhatsApp via Evolution API

1. Ouvrir le Manager Evolution API : `http://localhost:8085/manager`
2. Clé API (`apikey`) : valeur de `EVOLUTION_API_KEY` dans `.env` (par défaut `naffala-evolution-key-2026`).
3. Ouvrir l'instance `naffala` et **scanner le QR code** depuis WhatsApp (*Appareils connectés*).
4. Dans n8n (`http://localhost:5678`), importer les 4 fichiers de `/n8n` :
   - `n8n/workflow-prospects.json` (Workflow A)
   - `n8n/workflow-daily-digest.json` (Workflow B)
   - `n8n/workflow-error-handler.json` (Workflow C)
   - `n8n/workflow-wp-publish.json` (Workflow D)
5. Configurer uniquement les credentials **Google Sheets (OAuth2)** et **Google Gemini (clé AI Studio)** — la connexion Evolution API est déjà pré-injectée par variables d'environnement dans le conteneur n8n.

## Personnalisation du branding & visuels

Tout est centralisé dans :
- `frontend/src/styles/tokens.ts` (couleurs Palette Équilibre, logos, photos externes, textes, coordonnées).
