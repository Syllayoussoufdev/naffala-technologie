import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

export async function POST() {
  revalidateTag("posts");
  revalidateTag("services");
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/services");
  revalidatePath("/admin");

  return NextResponse.json({
    ok: true,
    message: "Cache Next.js synchronisé avec WordPress.",
    timestamp: new Date().toISOString(),
  });
}
