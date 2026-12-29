import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAdminActivity, requireAdminApi } from "@/lib/auth";

const priceSchema = z.object({
  newPrice: z.coerce.number().positive("Price must be greater than zero"),
  newDiscountPrice: z.coerce.number().nonnegative().nullable().optional(),
  reason: z.string().min(3, "Please provide a brief reason for audit logs"),
  confirmed: z.boolean().refine((v) => v === true, "Price change confirmation is required"),
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { admin, errorResponse } = await requireAdminApi("products:price");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const body = await req.json();
    const parsed = priceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid price update" }, { status: 400 });
    }

    const { newPrice, newDiscountPrice, reason } = parsed.data;
    if (newDiscountPrice && newDiscountPrice >= newPrice) {
      return NextResponse.json({ error: "Discount price must be lower than regular price" }, { status: 400 });
    }

    const result = await prisma.$transaction(async (tx) => {
      const existing = await tx.product.findUnique({ where: { id: params.id } });
      if (!existing) throw new Error("NOT_FOUND");

      const updated = await tx.product.update({
        where: { id: params.id },
        data: {
          price: newPrice,
          discountPrice: newDiscountPrice && newDiscountPrice > 0 ? newDiscountPrice : null,
        },
        include: { category: true, images: true },
      });

      const historyEntry = await tx.productPriceHistory.create({
        data: {
          productId: existing.id,
          previousPrice: existing.price,
          newPrice: updated.price,
          previousDiscount: existing.discountPrice,
          newDiscount: updated.discountPrice,
          reason: reason.trim(),
          changedById: admin.id,
          changedByName: admin.name,
        },
      });

      return { existing, updated, historyEntry };
    });

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "PRICE_UPDATE",
      entityType: "Product",
      entityId: result.updated.id,
      summary: `Price updated for ${result.updated.sku}: ₹${result.existing.price.toLocaleString("en-IN")} → ₹${result.updated.price.toLocaleString("en-IN")} (${reason})`,
      metadata: {
        previousPrice: result.existing.price,
        newPrice: result.updated.price,
        previousDiscount: result.existing.discountPrice,
        newDiscount: result.updated.discountPrice,
      },
      ipAddress: getClientIp(req),
    });

    // Immediately revalidate public routes so updated pricing propagates everywhere
    revalidatePath("/");
    revalidatePath("/collections");
    revalidatePath(`/products/${result.updated.slug}`);

    return NextResponse.json({
      product: result.updated,
      historyEntry: result.historyEntry,
    });
  } catch (err) {
    if (err instanceof Error && err.message === "NOT_FOUND") {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    console.error("Price update transaction error:", err);
    return NextResponse.json({ error: "Failed to update price" }, { status: 500 });
  }
}
