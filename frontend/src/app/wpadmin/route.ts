import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

function resolveWpAdminUrl(request: NextRequest): string {
  const host = (request.headers.get("host") || "").toLowerCase();
  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");

  if (isLocal) {
    return "http://localhost:8080/wp-admin/";
  }

  // 1. Lecture dynamique de LIENS_ACTIFS.txt si présent (toujours à jour même sans rebuild)
  try {
    const linksFile = path.resolve(process.cwd(), "..", "LIENS_ACTIFS.txt");
    if (fs.existsSync(linksFile)) {
      const content = fs.readFileSync(linksFile, "utf8");
      const match = content.match(/WordPress Admin\s*:\s*(https:\/\/[^\s]+)/i);
      if (match?.[1]) {
        const url = match[1].replace(/\/$/, "");
        return url.endsWith("/wp-admin") ? `${url}/` : `${url}/wp-admin/`;
      }
    }
  } catch {
    // fallback sur la variable d'environnement ci-dessous
  }

  // 2. Fallback sur NEXT_PUBLIC_WP_ADMIN_URL
  const envUrl = (
    process.env.NEXT_PUBLIC_WP_ADMIN_URL || "http://localhost:8080"
  ).replace(/\/$/, "");

  return envUrl.endsWith("/wp-admin") ? `${envUrl}/` : `${envUrl}/wp-admin/`;
}

export async function GET(request: NextRequest) {
  const target = resolveWpAdminUrl(request);
  return NextResponse.redirect(target, { status: 307 });
}
