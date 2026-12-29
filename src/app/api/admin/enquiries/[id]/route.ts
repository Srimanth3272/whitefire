import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAdminActivity, requireAdminApi } from "@/lib/auth";

const patchSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "IN_PROGRESS", "QUOTATION_SENT", "COMPLETED", "CLOSED"]).optional(),
  internalNotes: z.string().nullable().optional(),
  assignedToId: z.string().nullable().optional(),
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { admin, errorResponse } = await requireAdminApi("enquiries:write");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid update" }, { status: 400 });

    const updated = await prisma.enquiry.update({
      where: { id: params.id },
      data: parsed.data,
      include: {
        product: { select: { name: true, sku: true } },
        assignedTo: { select: { id: true, name: true } },
      },
    });

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "ENQUIRY_UPDATE",
      entityType: "Enquiry",
      entityId: updated.id,
      summary: `Updated enquiry ${updated.referenceNo} status to ${updated.status}`,
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({ enquiry: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry" }, { status: 500 });
  }
}
