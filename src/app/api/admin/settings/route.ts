import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAdminActivity, requireAdminApi } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const rows = await prisma.websiteSetting.findMany({ orderBy: [{ group: "asc" }, { key: "asc" }] });
  return NextResponse.json({ settings: rows });
}

export async function PATCH(req: Request) {
  const { admin, errorResponse } = await requireAdminApi("settings:write");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const { updates } = (await req.json()) as { updates: { key: string; value: string }[] };
    if (!Array.isArray(updates)) {
      return NextResponse.json({ error: "Invalid settings payload" }, { status: 400 });
    }

    await prisma.$transaction(
      updates.map((u) =>
        prisma.websiteSetting.upsert({
          where: { key: u.key },
          update: { value: String(u.value) },
          create: { key: u.key, value: String(u.value), group: "general" },
        })
      )
    );

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "SETTINGS_UPDATE",
      entityType: "Settings",
      summary: `Updated ${updates.length} website configuration key(s): ${updates.map((u) => u.key).join(", ")}`,
      ipAddress: getClientIp(req),
    });

    revalidatePath("/");
    revalidatePath("/collections");
    revalidatePath("/contact");

    const rows = await prisma.websiteSetting.findMany({ orderBy: [{ group: "asc" }, { key: "asc" }] });
    return NextResponse.json({ settings: rows });
  } catch (err) {
    console.error("Settings update error:", err);
    return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
  }
}
