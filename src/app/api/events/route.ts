import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { FALLBACK_EVENTS } from "@/lib/fallback-data";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") || "all";

  if (!isDatabaseConfigured) {
    const events = type === "all" ? FALLBACK_EVENTS : FALLBACK_EVENTS.filter((e) => e.eventType === type);
    return NextResponse.json({ events });
  }

  try {
    const where: Record<string, unknown> = { isPublished: true };
    if (type !== "all") where.eventType = type;

    const events = await prisma.event.findMany({
      where,
      orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    });

    if (events.length === 0 && type === "all") {
      return NextResponse.json({ events: FALLBACK_EVENTS });
    }
    return NextResponse.json({ events });
  } catch {
    const events = type === "all" ? FALLBACK_EVENTS : FALLBACK_EVENTS.filter((e) => e.eventType === type);
    return NextResponse.json({ events });
  }
}
