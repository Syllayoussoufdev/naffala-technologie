import { NextRequest, NextResponse } from "next/server";

const WP_ORIGIN = (
  process.env.WORDPRESS_API_URL || "http://localhost:8080/wp-json/wp/v2"
).replace(/\/wp-json\/.*$/, "");

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  if (!segments || segments.length === 0) {
    return NextResponse.json({ error: "Chemin média manquant" }, { status: 400 });
  }

  // Protection contre la traversée de répertoire
  if (segments.some((s) => s.includes("..") || s.includes("\\"))) {
    return NextResponse.json({ error: "Chemin invalide" }, { status: 400 });
  }

  const targetUrl = `${WP_ORIGIN}/wp-content/uploads/${segments
    .map((s) => encodeURIComponent(s))
    .join("/")}`;

  try {
    const upstream = await fetch(targetUrl, {
      next: { revalidate: 3600 },
    });

    if (!upstream.ok) {
      return new NextResponse("Image introuvable", { status: upstream.status });
    }

    const contentType =
      upstream.headers.get("content-type") || "application/octet-stream";
    const buffer = await upstream.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return new NextResponse("Service média indisponible", { status: 502 });
  }
}
