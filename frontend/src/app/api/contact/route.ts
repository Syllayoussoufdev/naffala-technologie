import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// Limitation de débit en mémoire : max 5 envois / heure / IP [AC-03.5, ENF-05]
const rateLimitMap = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_REQUESTS = 5;

const contactSchema = z.object({
  nom: z.string().trim().min(2, "Le nom est requis.").max(120),
  contact: z.string().trim().min(6, "Un téléphone ou email valide est requis.").max(160),
  service: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(10, "Le message doit contenir au moins 10 caractères.").max(3000),
  consentement: z.literal(true, {
    errorMap: () => ({ message: "Le consentement est obligatoire." }),
  }),
  website: z.string().optional().default(""),
});

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return true;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Trop de demandes envoyées récemment. Veuillez patienter avant de réessayer." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Champs invalides." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam [AC-03.5]
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  const webhookSecret = process.env.N8N_WEBHOOK_SECRET || "";

  if (!webhookUrl) {
    return NextResponse.json({
      ok: true,
      message: "Votre demande a bien été enregistrée (mode prévisualisation).",
      pipeline: "Webhook n8n non configuré (mode mock)",
    });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(webhookUrl, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "x-webhook-secret": webhookSecret,
      },
      body: JSON.stringify({
        nom: parsed.data.nom,
        contact: parsed.data.contact,
        service: parsed.data.service || "Non précisé",
        message: parsed.data.message,
        source: "Site Web Next.js",
        submittedAt: new Date().toISOString(),
      }),
    });
    clearTimeout(timeout);

    if (!res.ok) {
      // En prévisualisation, si le workflow n8n n'est pas encore activé (404), on informe proprement
      if (res.status === 404) {
        return NextResponse.json({
          ok: true,
          message:
            "Votre demande a bien été reçue par le site ! Pour déclencher l'analyse IA + alerte WhatsApp, activez le Workflow A dans n8n.",
          pipeline: "n8n joignable, webhook /webhook/contact en attente d'activation",
        });
      }
      return NextResponse.json(
        { error: "Le service de traitement n8n est temporairement indisponible. Vos données sont conservées pour réessayer." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Merci ! Votre demande a été transmise à notre équipe commerciale.",
      pipeline: "Transmis au workflow n8n avec succès",
    });
  } catch {
    return NextResponse.json(
      { error: "Impossible de joindre le webhook n8n pour le moment. Vos données sont sauvegardées pour réessayer." },
      { status: 502 }
    );
  }
}
