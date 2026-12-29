import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAdminActivity, requireAdminApi } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";

const eventSchema = z.object({
  title: z.string().min(3, "Event title is required"),
  slug: z.string().optional(),
  eventType: z.enum(["ATTENDED", "CONDUCTED", "UPCOMING"]).default("ATTENDED"),
  location: z.string().min(2, "Location is required"),
  eventDate: z.string().min(2, "Event date / edition is required"),
  summary: z.string().min(6, "Short summary is required"),
  description: z.string().min(10, "Description is required"),
  coverImage: z.string().min(1, "Cover image URL is required"),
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

export async function GET() {
  const { errorResponse } = await requireAdminApi("products:read");
  if (errorResponse) return errorResponse;

  const events = await prisma.event.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ events });
}

export async function POST(req: Request) {
  const { admin, errorResponse } = await requireAdminApi("products:write");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const body = await req.json();
    const parsed = eventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid event data" }, { status: 400 });
    }
    const d = parsed.data;
    const baseSlug = slugify(d.slug || d.title);
    const exists = await prisma.event.findUnique({ where: { slug: baseSlug } });
    const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const event = await prisma.event.create({
      data: {
        title: d.title.trim(),
        slug,
        eventType: d.eventType,
        location: d.location.trim(),
        eventDate: d.eventDate.trim(),
        summary: d.summary.trim(),
        description: d.description.trim(),
        coverImage: d.coverImage,
        galleryImages: d.galleryImages?.length ? JSON.stringify(d.galleryImages) : null,
        fixedCost: d.fixedCost ?? null,
        costLabel: d.costLabel?.trim() || null,
        isFeatured: d.isFeatured ?? false,
        isPublished: d.isPublished ?? true,
        sortOrder: d.sortOrder ?? 0,
      },
    });

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "EVENT_CREATE",
      entityType: "Event",
      entityId: event.id,
      summary: `Created ${event.eventType} event "${event.title}"${event.fixedCost ? ` (Fixed Cost: ₹${event.fixedCost.toLocaleString("en-IN")})` : ""}`,
      ipAddress: getClientIp(req),
    });

    revalidatePath("/events");
    return NextResponse.json({ event }, { status: 201 });
  } catch (err) {
    console.error("Event create error:", err);
    return NextResponse.json({ error: "Failed to create event" }, { status: 500 });
  }
}
