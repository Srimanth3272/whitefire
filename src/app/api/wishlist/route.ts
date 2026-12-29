import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";

const toggleSchema = z.object({
  visitorKey: z.string().min(6),
  productId: z.string().min(1),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const visitorKey = searchParams.get("visitorKey") || "";
  if (!visitorKey) return NextResponse.json({ items: [] });

  const [items, settings] = await Promise.all([
    prisma.wishlistItem.findMany({
      where: { visitorKey },
      include: {
        product: {
          include: {
            category: true,
            images: { orderBy: { sortOrder: "asc" } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    getSiteSettings(),
  ]);

  return NextResponse.json({
    items: items.map((i) => ({
      id: i.id,
      productId: i.productId,
      product: {
        ...i.product,
        price: settings.show_public_prices && i.product.priceVisible ? i.product.price : null,
        discountPrice: settings.show_public_prices && i.product.priceVisible ? i.product.discountPrice : null,
        displayPriceEnabled: settings.show_public_prices && i.product.priceVisible,
      },
    })),
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = toggleSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    const { visitorKey, productId } = parsed.data;
    const existing = await prisma.wishlistItem.findUnique({
      where: { visitorKey_productId: { visitorKey, productId } },
    });

    if (existing) {
      await prisma.wishlistItem.delete({ where: { id: existing.id } });
      return NextResponse.json({ wishlisted: false });
    }

    await prisma.wishlistItem.create({ data: { visitorKey, productId } });
    return NextResponse.json({ wishlisted: true });
  } catch {
    return NextResponse.json({ error: "Failed to update wishlist" }, { status: 500 });
  }
}
