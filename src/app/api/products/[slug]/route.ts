import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  try {
    const [product, settings] = await Promise.all([
      prisma.product.findFirst({
        where: { slug: params.slug, isPublished: true, isArchived: false },
        include: {
          category: true,
          images: { orderBy: { sortOrder: "asc" } },
        },
      }),
      getSiteSettings(),
    ]);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await prisma.product.update({
      where: { id: product.id },
      data: { viewsCount: { increment: 1 } },
    }).catch(() => {});

    const canShowPrice = settings.show_public_prices && product.priceVisible;

    return NextResponse.json({
      product: {
        ...product,
        price: canShowPrice ? product.price : null,
        discountPrice: canShowPrice ? product.discountPrice : null,
        displayPriceEnabled: canShowPrice,
      },
      currency: settings.price_currency,
    });
  } catch (err) {
    console.error("Product detail error:", err);
    return NextResponse.json({ error: "Failed to load product" }, { status: 500 });
  }
}
