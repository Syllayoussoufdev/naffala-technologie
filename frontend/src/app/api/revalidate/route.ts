import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

export async function POST(request: NextRequest) {
  const secret = request.headers.get("x-revalidate-secret");
  const expected = process.env.REVALIDATE_SECRET;

  if (!expected || secret !== expected) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  let body: { type?: string; slug?: string } = {};
  try {
    body = (await request.json()) as { type?: string; slug?: string };
  } catch {
    // body optionnel
  }

  revalidateTag("posts");
  revalidateTag("services");
  if (body.slug) {
    revalidateTag(`post-${body.slug}`);
    revalidateTag(`service-${body.slug}`);
  }

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/services");

  return NextResponse.json({
    revalidated: true,
    type: body.type || "all",
    slug: body.slug || null,
    timestamp: new Date().toISOString(),
  });
}
