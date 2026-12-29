import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { csvEscape } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const [products, settings] = await Promise.all([
    prisma.product.findMany({
      where: { isPublished: true, isArchived: false },
      include: { category: true },
      orderBy: [{ category: { displayOrder: "asc" } }, { name: "asc" }],
    }),
    getSiteSettings(),
  ]);

  const header = [
    "SKU",
    "Product Name",
    "Category",
    "Metal",
    "Purity",
    "Setting Type",
    "Diamond Carat",
    "Colour",
    "Clarity",
    "Weight (g)",
    "Stock Status",
    "Price (INR)",
    "Discount Price (INR)",
    "Certification",
  ].join(",");

  const rows = products.map((p) => {
    const show = settings.show_public_prices && p.priceVisible;
    return [
      csvEscape(p.sku),
      csvEscape(p.name),
      csvEscape(p.category.name),
      csvEscape(p.goldType),
      csvEscape(p.goldPurity),
      csvEscape(p.settingType),
      csvEscape(p.diamondCarat ?? ""),
      csvEscape(p.diamondColour ?? ""),
      csvEscape(p.diamondClarity ?? ""),
      csvEscape(p.jewelleryWeight ?? ""),
      csvEscape(p.stockStatus),
      csvEscape(show ? p.price : "Request Quote"),
      csvEscape(show && p.discountPrice ? p.discountPrice : ""),
      csvEscape(p.certification ?? ""),
    ].join(",");
  });

  const csv = [header, ...rows].join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="whitefire-diamonds-catalogue.csv"',
    },
  });
}
