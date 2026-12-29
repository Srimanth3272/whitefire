import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || "";
    const q = searchParams.get("q")?.trim() || "";

    const where: Record<string, unknown> = {
      status: "PUBLISHED",
      OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
    };

    if (category && category !== "all") {
      where.category = { slug: category };
    }
    if (q) {
      where.AND = [
        {
          OR: [
            { title: { contains: q } },
            { excerpt: { contains: q } },
            { content: { contains: q } },
          ],
        },
      ];
    }

    const posts = await prisma.blogPost.findMany({
      where,
      include: {
        category: true,
        tags: { include: { tag: true } },
      },
      orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
    });

    return NextResponse.json({ posts });
  } catch (err) {
    console.error("Blog GET error:", err);
    return NextResponse.json({ error: "Failed to load articles" }, { status: 500 });
  }
}
