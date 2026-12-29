import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { csvEscape } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { errorResponse } = await requireAdminApi("enquiries:read");
  if (errorResponse) return errorResponse;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "all";
  const format = searchParams.get("format") || "json";

  const where = status !== "all" ? { status } : {};
  const enquiries = await prisma.enquiry.findMany({
    where,
    include: {
      product: { select: { name: true, sku: true } },
      assignedTo: { select: { id: true, name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  if (format === "csv") {
    const header = ["Reference", "Date", "Name", "Company", "Email", "Phone", "Country", "Type", "Category", "Product SKU", "Status", "Message"].join(",");
    const rows = enquiries.map((e) =>
      [
        csvEscape(e.referenceNo),
        csvEscape(e.createdAt.toISOString()),
        csvEscape(e.name),
        csvEscape(e.companyName || ""),
        csvEscape(e.email),
        csvEscape(e.phone),
        csvEscape(e.country),
        csvEscape(e.enquiryType),
        csvEscape(e.productCategory || ""),
        csvEscape(e.product?.sku || ""),
        csvEscape(e.status),
        csvEscape(e.message),
      ].join(",")
    );
    return new NextResponse([header, ...rows].join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="whitefire-enquiries-report.csv"',
      },
    });
  }

  const admins = await prisma.adminUser.findMany({
    where: { isActive: true },
    select: { id: true, name: true, email: true },
  });

  return NextResponse.json({ enquiries, admins });
}
