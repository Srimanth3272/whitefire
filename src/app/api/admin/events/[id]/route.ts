import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAdminActivity, requireAdminApi } from "@/lib/auth";

const patchSchema = z.object({
  title: z.string().min(3).optional(),
  eventType: z.enum(["ATTENDED", "CONDUCTED", "UPCOMING"]).optional(),
  location: z.string().min(2).optional(),
  eventDate: z.string().min(2).optional(),
  summary: z.string().min(6).optional(),
  description: z.string().min(10).optional(),
  coverImage: z.string().min(1).optional(),
  galleryImages: z
    .array(
      z.object({
        url: z.string().min(1),
        caption: z.string().optional(),
        fixedPrice: z.coerce.number().nonnegative().nullable().optional(),
      })
    )
    .optional(),
  fixedCost: z.coerce.number().nonnegative().nullable().optional(),
  costLabel: z.string().nullable().optional(),
  isFeatured: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  sortOrder: z.coerce.number().int().optional(),
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { admin, errorResponse } = await requireAdminApi("products:write");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid update" }, { status: 400 });
    }
    const { galleryImages, ...rest } = parsed.data;
    const updated = await prisma.event.update({
      where: { id: params.id },
      data: {
        ...rest,
        ...(galleryImages !== undefined ? { galleryImages: JSON.stringify(galleryImages) } : {}),
      },
    });

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "EVENT_UPDATE",
      entityType: "Event",
      entityId: updated.id,
      summary: `Updated event "${updated.title}"${updated.fixedCost !== null ? ` (Fixed Cost: ₹${updated.fixedCost.toLocaleString("en-IN")})` : ""}`,
      ipAddress: getClientIp(req),
    });

    revalidatePath("/events");
    return NextResponse.json({ event: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update event" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { admin, errorResponse } = await requireAdminApi("products:delete");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const deleted = await prisma.event.delete({ where: { id: params.id } });
    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "EVENT_DELETE",
      entityType: "Event",
      entityId: deleted.id,
      summary: `Deleted event "${deleted.title}"`,
      ipAddress: getClientIp(req),
    });
    revalidatePath("/events");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete event" }, { status: 500 });
  }
}
