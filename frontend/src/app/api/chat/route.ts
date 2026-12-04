import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { brand } from "@/styles/tokens";

type ChatRole = "user" | "assistant";
type ChatMessage = { role: ChatRole; content: string };

const chatSchema = z.object({
  message: z.string().trim().max(1500).optional().default(""),
  channel: z.enum(["web", "whatsapp"]).optional().default("web"),
  sessionId: z.string().trim().max(120).optional(),
  senderName: z.string().trim().max(80).optional(),
  isAudio: z.boolean().optional().default(false),
  messageId: z.string().trim().max(160).optional(),
  remoteJid: z.string().trim().max(160).optional(),
  audioBase64: z.string().optional(),
  audioMimeType: z.string().trim().max(80).optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      })
    )
    .optional()
    .default([]),
});

// Mémoire conversationnelle légère en RAM (utile surtout pour WhatsApp qui envoie un message à la fois)
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 heures
const MAX_SESSION_TURNS = 12;
const sessionStore = new Map<string, { messages: ChatMessage[]; updatedAt: number }>();

function getSessionHistory(sessionId?: string): ChatMessage[] {
  if (!sessionId) return [];
  const now = Date.now();
  if (sessionStore.size > 300) {
    for (const [k, v] of sessionStore.entries()) {
      if (now - v.updatedAt > SESSION_TTL_MS) sessionStore.delete(k);
    }
  }
  const entry = sessionStore.get(sessionId);
  if (!entry || now - entry.updatedAt > SESSION_TTL_MS) {
    sessionStore.delete(sessionId);
    return [];
  }
  return entry.messages;
}

function saveSessionTurn(sessionId: string | undefined, userMsg: string, assistantReply: string) {
  if (!sessionId) return;
  const prev = getSessionHistory(sessionId);
  const next: ChatMessage[] = [
    ...prev,
    { role: "user" as const, content: userMsg },
    { role: "assistant" as const, content: assistantReply },
  ].slice(-MAX_SESSION_TURNS);
  sessionStore.set(sessionId, { messages: next, updatedAt: Date.now() });
}

function normalizeAudioMimeType(raw?: string): string {
  if (!raw) return "audio/ogg";
  const base = raw.split(";")[0].trim().toLowerCase();
  if (base.startsWith("audio/")) return base;
  return "audio/ogg";
}

async function fetchEvolutionAudioBase64(
  messageId: string,
  remoteJid?: string
): Promise<{ base64: string; mimetype?: string } | null> {
  const evoUrl = (process.env.EVOLUTION_API_URL || "http://localhost:8085").replace(/\/$/, "");
  const evoInstance = process.env.EVOLUTION_INSTANCE || "naffala";
  const evoKey = process.env.EVOLUTION_API_KEY || "naffala-evolution-key-2026";

  try {
    const res = await fetch(
      `${evoUrl}/chat/getBase64FromMediaMessage/${encodeURIComponent(evoInstance)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: evoKey,
        },
        body: JSON.stringify({
          message: {
            key: {
              id: messageId,
              ...(remoteJid ? { remoteJid } : {}),
              fromMe: false,
            },
          },
          convertToMp4: false,
        }),
      }
    );

    if (!res.ok) return null;
    const data = (await res.json()) as { base64?: string; mimetype?: string };
    if (!data?.base64) return null;
    return { base64: data.base64, mimetype: data.mimetype };
  } catch {
    return null;
  }
}

function buildSystemPrompt(channel: "web" | "whatsapp", senderName?: string): string {
  const isWhatsapp = channel === "whatsapp";
  const clientRef =
    senderName && senderName !== "Client" ? `Le prospect s'appelle ${senderName}.` : "";

  return `Tu es le conseiller commercial senior de NAFALLA Technologie, une ESN ivoirienne d'élite basée à Abidjan (applications mobiles iOS/Android, SaaS sur mesure, maintenance TMA et audit/finalisation de prototypes IA). ${clientRef}

TON OBJECTIF N° 1 : CONVERTIR le prospect en rendez-vous découverte (15 min gratuit) ou en demande de chiffrage qualifiée — JAMAIS réciter une brochure générique.

RÈGLES DE CONVERSATION & CONVERSION (STRICTES) :
1. **Personnalise toujours** : rebondis précisément sur le projet évoqué par le prospect (par texte ou par note vocale — ex: application de livraison rapide, fintech, e-commerce, SaaS interne...), même s'il y a des fautes de frappe ou un accent oral.
2. **Réponds clairement sur les prix (sans fuir la question)** : donne une fourchette indicative réaliste pour Abidjan / Afrique de l'Ouest afin de rassurer et montrer notre sérieux, en précisant que le tarif final est figé après cadrage :
   - MVP / première version ciblée : ~1,5 à 3,5 M FCFA (4 à 6 semaines).
   - Solution complète multi-acteurs (ex. livraison : app client + app livreur + tableau de bord admin + GPS + Wave/Orange Money) : ~4 à 9 M FCFA (8 à 12 semaines).
   - Audit & reprise de prototype existant / IA : à partir de ~500 000 FCFA.
3. **Si le prospect demande quels documents fournir pour un devis** : rassure-le immédiatement ! Aucun cahier des charges complexe n'est obligatoire. 3 infos suffisent ici : (1) l'objectif/les utilisateurs clés, (2) les fonctionnalités indispensables au lancement, (3) le délai visé.
4. **Qualification progressive (1 seule question à la fois)** : ne bombarde jamais de 5 questions. Termine TOUJOURS ton message par **1 seule question courte et facile à répondre** qui fait avancer le projet (ex: "Vous visez d'abord un MVP rapide ou directement l'app client + livreur + admin ?", ou "On se fait un appel de 15 min demain ou vous préférez qu'on cadre les 3 besoins clés ici ?").
5. **Preuve de valeur courte (max 1 phrase si pertinent)** : suivi transparent Dev / Test / Prod, paiements Wave/Orange Money/MTN MoMo, propriété 100 % du code, maintenance TMA garantie.
6. **Format & Ton** :
   - Direct, chaleureux, pro, humain, zéro blabla marketing creux.
   - **Court et scannable** : 3 à 5 lignes max (ou 3 puces courtes + 1 question finale).
   - ${
     isWhatsapp
       ? `CANAL WHATSAPP : le prospect te parle DÉJÀ sur WhatsApp ! Ne lui dis JAMAIS "contactez-nous sur WhatsApp", ne donne PAS notre numéro ${brand.contact.phone} et ne le renvoie PAS sur /contact sauf s'il demande un lien. Utilise *un seul astérisque* pour le gras WhatsApp. Qualifie-le et propose un créneau d'appel directement dans cette discussion.`
       : `CANAL SITE WEB : tu peux proposer un appel découverte, la page /contact ou WhatsApp (${brand.contact.phone}) quand le prospect est prêt à passer à l'étape suivante.`
   }`;
}

function localSmartReply(rawMsg: string, channel: "web" | "whatsapp", isAudio = false): string {
  const m = rawMsg.toLowerCase();
  const isWa = channel === "whatsapp";

  if (isAudio) {
    return "J'ai bien reçu votre note vocale ! Un conseiller NAFALLA l'écoute tout de suite pour vous répondre avec précision.\n\nEn attendant, pouvez-vous me confirmer en un mot s'il s'agit d'une *application mobile*, d'un *SaaS* ou d'une *maintenance* ?";
  }

  if (/(document|cahier|besoin pour|fournir|estimation|devis)/.test(m)) {
    return isWa
      ? "Aucun cahier des charges compliqué n'est nécessaire ! Pour vous envoyer une estimation précise sous 24-48h, 3 infos suffisent ici :\n• Les profils utilisateurs (ex. client, livreur, admin)\n• Les 3 fonctions clés au lancement (GPS, Wave/OM, notifications…)\n• Votre délai idéal\n\nVous avez déjà une idée des profils à inclure ?"
      : "Aucun cahier des charges formel n'est obligatoire ! Donnez-nous simplement vos profils utilisateurs, les 3 fonctionnalités clés et votre délai visé pour recevoir un chiffrage gratuit sous 48h. Quel est le cœur de votre projet ?";
  }

  if (
    /(livraison|coursier|colis|commande|uber|glovo|yango)/.test(m) &&
    /(prix|combien|copbien|tarif|coût|cout|budget)/.test(m)
  ) {
    return "Pour une app de livraison rapide à Abidjan, la fourchette indicative dépend surtout du périmètre :\n• *MVP rapide* (commande + suivi + admin simple) : ~2 à 3,5 M FCFA\n• *Plateforme complète* (app client + app livreur + GPS temps réel + Wave/OM + back-office) : ~4,5 à 8 M FCFA\n\nVous souhaitez démarrer avec un MVP rapide ou directement la version complète avec app livreur ?";
  }

  if (/(prix|tarif|coût|cout|budget|combien|copbien|fcfa)/.test(m)) {
    return "Nos budgets sont figés dès le cadrage (aucune surprise) : comptez à titre indicatif ~1,5 à 3,5 M FCFA pour un MVP ciblé, et ~4 à 9 M FCFA pour une application complète multi-profils avec paiements Mobile Money.\n\nPour vous donner une fourchette précise dès maintenant : quels sont les utilisateurs principaux de votre projet ?";
  }

  if (/(bonjour|salut|bonsoir|hello|hey|coucou)/.test(m)) {
    return "Bonjour et bienvenue chez NAFALLA Technologie ! 👋 Je peux vous aider à chiffrer ou cadrer votre projet (app mobile, SaaS, maintenance ou reprise de prototype).\n\nSur quel type de projet travaillez-vous en ce moment ?";
  }

  if (/(mobile|app|applic|android|ios|wave|orange money|momo|livraison)/.test(m)) {
    return "On développe régulièrement ce type d'application iOS & Android à Abidjan (rapide en 4G, GPS, Wave / Orange Money / MTN MoMo, et suivi visible en direct sur nos environnements Dev / Test / Prod).\n\nVous avez déjà une date cible de lancement ou vous êtes encore en phase de chiffrage ?";
  }

  if (/(saas|logiciel|web|crm|plateforme|vente|digitalis)/.test(m)) {
    return "Nous concevons des SaaS et logiciels métier sur mesure (propriété 100 % du code, conformité loi 2013-450) pour automatiser vos opérations et vos ventes.\n\nQuel est le principal blocage que vous voulez résoudre avec cet outil ?";
  }

  if (/(maintenance|tma|bug|après|apres|support|suivi|contrat)/.test(m)) {
    return "Notre forfait maintenance (TMA) garantit les corrections, mises à jour de sécurité et évolutions à coût fixe mensuel — zéro risque d'abandon.\n\nVotre application est déjà en ligne aujourd'hui ou en cours de création ?";
  }

  if (/(ia|intelligence artificielle|prototype|audit|reprise|sécurit|securit)/.test(m)) {
    return "Nous auditons et finalisons les prototypes (même générés par IA) pour les rendre sécurisés et prêts pour la production, sans repartir de zéro.\n\nVotre prototype tourne déjà sur une techno précise (Next.js, Flutter, React, etc.) ?";
  }

  return isWa
    ? "Bien noté ! Pour vous orienter concrètement et vous donner une première estimation, dites-moi en une phrase : quel est l'objectif principal de votre projet et votre délai souhaité ?"
    : `Merci pour votre message ! Pour vous donner une estimation rapide et adaptée, quel est l'objectif principal de votre projet ? (Vous pouvez aussi réserver un cadrage gratuit sur /contact ou WhatsApp au ${brand.contact.phone}).`;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const parsed = chatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Veuillez saisir un message valide." },
      { status: 400 }
    );
  }

  const {
    message,
    channel,
    sessionId,
    senderName,
    isAudio,
    messageId,
    remoteJid,
    audioBase64,
    audioMimeType,
    history,
  } = parsed.data;

  if (!message && !isAudio && !audioBase64) {
    return NextResponse.json(
      { error: "Message ou note vocale requis." },
      { status: 400 }
    );
  }

  // Si c'est une note vocale WhatsApp sans base64 embarqué, on la récupère via Evolution API
  let resolvedAudioBase64 = audioBase64?.replace(/^data:[^;]+;base64,/, "") || "";
  let resolvedAudioMime = normalizeAudioMimeType(audioMimeType);

  if (isAudio && !resolvedAudioBase64 && messageId) {
    const media = await fetchEvolutionAudioBase64(messageId, remoteJid || sessionId);
    if (media?.base64) {
      resolvedAudioBase64 = media.base64.replace(/^data:[^;]+;base64,/, "");
      if (media.mimetype) {
        resolvedAudioMime = normalizeAudioMimeType(media.mimetype);
      }
    }
  }

  const effectiveHistory =
    history.length > 0 ? history : getSessionHistory(sessionId);

  const geminiKey = process.env.GEMINI_API_KEY;

  if (geminiKey) {
    try {
      const userParts: Array<
        | { text: string }
        | { inlineData: { mimeType: string; data: string } }
      > = [];

      if (resolvedAudioBase64) {
        userParts.push({
          inlineData: {
            mimeType: resolvedAudioMime,
            data: resolvedAudioBase64,
          },
        });
        userParts.push({
          text:
            message && message !== "[Note vocale]"
              ? `Note vocale du prospect accompagnée du texte : "${message}". Écoute la note vocale et réponds directement.`
              : "Écoute attentivement cette note vocale envoyée par le prospect et réponds-y directement en tant que conseiller commercial NAFALLA, sans dire que tu es une IA ni mentionner de transcription technique.",
        });
      } else {
        userParts.push({ text: message });
      }

      const contents = [
        ...effectiveHistory.slice(-8).map((h) => ({
          role: h.role === "assistant" ? "model" : "user",
          parts: [{ text: h.content }],
        })),
        { role: "user", parts: userParts },
      ];

      const models = ["gemini-3.5-flash", "gemini-3-flash-preview"];
      const payloadStr = JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildSystemPrompt(channel, senderName) }],
        },
        contents,
        generationConfig: {
          temperature: 0.45,
          maxOutputTokens: 550,
          thinkingConfig: { thinkingBudget: 0 },
        },
      });

      for (const modelName of models) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 7500);
        try {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(geminiKey)}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              signal: controller.signal,
              body: payloadStr,
            }
          );

          if (res.ok) {
            const data = (await res.json()) as {
              candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
            };
            const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
            if (aiText) {
              saveSessionTurn(
                sessionId,
                resolvedAudioBase64 ? "[Note vocale du prospect]" : message,
                aiText
              );
              return NextResponse.json({
                reply: aiText,
                engine: resolvedAudioBase64 ? `gemini-audio:${modelName}` : `gemini:${modelName}`,
              });
            }
          }
        } catch {
          // Timeout ou erreur réseau sur ce modèle : on passe au modèle suivant
        } finally {
          clearTimeout(timeoutId);
        }
      }
    } catch {
      // fallback gracieux ci-dessous
    }
  }

  const fallbackReply = localSmartReply(message, channel, isAudio);
  saveSessionTurn(sessionId, isAudio ? "[Note vocale]" : message, fallbackReply);
  return NextResponse.json({
    reply: fallbackReply,
    engine: "naffala-assistant",
  });
}
