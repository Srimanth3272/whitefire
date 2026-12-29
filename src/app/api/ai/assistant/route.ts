import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateJewelleryAssistantReply } from "@/lib/ai";
import { getSiteSettings } from "@/lib/settings";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message required" }, { status: 400 });
    }

    const [products, settings] = await Promise.all([
      prisma.product.findMany({
        where: { isPublished: true, isArchived: false },
        include: { category: true, images: { where: { isPrimary: true }, take: 1 } },
        take: 24,
      }),
      getSiteSettings(),
    ]);

    const summary = products.map((p) => ({
      name: p.name,
      slug: p.slug,
      category: p.category.name,
      goldPurity: p.goldPurity,
      settingType: p.settingType,
      price: settings.show_public_prices && p.priceVisible ? p.price : undefined,
      priceVisible: settings.show_public_prices && p.priceVisible,
    }));

    const reply = generateJewelleryAssistantReply(message, summary);
    const recommendedProducts = (reply.recommendedSlugs || [])
      .map((slug) => products.find((p) => p.slug === slug))
      .filter(Boolean)
      .map((p) => ({
        name: p!.name,
        slug: p!.slug,
        goldPurity: p!.goldPurity,
        image: p!.images[0]?.url || "/images/hero-necklace.jpg",
        category: p!.category.name,
      }));

    return NextResponse.json({
      answer: reply.answer,
      suggestions: reply.suggestions,
      recommendedProducts,
    });
  } catch (err) {
    console.error("AI assistant error:", err);
    return NextResponse.json({ error: "Assistant temporarily unavailable" }, { status: 500 });
  }
}
