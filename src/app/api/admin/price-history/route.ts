import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { errorResponse } = await requireAdminApi("products:read");
  if (errorResponse) return errorResponse;

  const history = await prisma.productPriceHistory.findMany({
    include: {
      product: { select: { sku: true, name: true, slug: true, price: true, discountPrice: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return NextResponse.json({ history });
}
