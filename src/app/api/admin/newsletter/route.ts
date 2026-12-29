import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { csvEscape } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { errorResponse } = await requireAdminApi("enquiries:read");
  if (errorResponse) return errorResponse;

  const { searchParams } = new URL(req.url);
  const subscribers = await prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" } });

  if (searchParams.get("format") === "csv") {
    const header = "Email,Name,Source,Active,Subscribed At";
    const rows = subscribers.map((s) =>
      [csvEscape(s.email), csvEscape(s.name || ""), csvEscape(s.source), s.isActive, s.createdAt.toISOString()].join(",")
    );
    return new NextResponse([header, ...rows].join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="whitefire-subscribers.csv"',
      },
    });
  }

  return NextResponse.json({ subscribers });
}
