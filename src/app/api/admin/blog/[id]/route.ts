import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAdminActivity, requireAdminApi } from "@/lib/auth";
import { estimateReadingTime, slugify } from "@/lib/utils";

const patchSchema = z.object({
  title: z.string().min(4).optional(),
  slug: z.string().optional(),
  excerpt: z.string().min(10).optional(),
  content: z.string().min(20).optional(),
  coverImage: z.string().nullable().optional(),
  categoryId: z.string().optional(),
  authorName: z.string().optional(),
  authorTitle: z.string().optional(),
  seoTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  status: z.enum(["DRAFT", "SCHEDULED", "PUBLISHED"]).optional(),
  scheduledFor: z.string().nullable().optional(),
  isFeatured: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { admin, errorResponse } = await requireAdminApi("blog:write");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });

    const { tags, slug, scheduledFor, status, ...rest } = parsed.data;
    const data: Record<string, unknown> = { ...rest };
    if (slug) data.slug = slugify(slug);
    if (rest.content) data.readingTimeMin = estimateReadingTime(rest.content);
    if (status) {
      data.status = status === "PUBLISHED" && admin.role === "EDITOR" ? "DRAFT" : status;
      if (data.status === "PUBLISHED") data.publishedAt = new Date();
      if (data.status === "SCHEDULED" && scheduledFor) data.scheduledFor = new Date(scheduledFor);
    }

    const updated = await prisma.$transaction(async (tx) => {
      if (tags) {
        await tx.blogPostTag.deleteMany({ where: { postId: params.id } });
        for (const t of tags) {
          if (!t.trim()) continue;
          const tSlug = slugify(t);
          const tag = await tx.blogTag.upsert({
            where: { slug: tSlug },
            update: {},
            create: { name: t.trim(), slug: tSlug },
          });
          await tx.blogPostTag.create({ data: { postId: params.id, tagId: tag.id } });
        }
      }
      return tx.blogPost.update({
        where: { id: params.id },
        data,
        include: { category: true, tags: { include: { tag: true } } },
      });
    });

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "BLOG_UPDATE",
      entityType: "BlogPost",
      entityId: updated.id,
      summary: `Updated article "${updated.title}" (${updated.status})`,
      ipAddress: getClientIp(req),
    });

    revalidatePath("/blog");
    revalidatePath(`/blog/${updated.slug}`);
    return NextResponse.json({ post: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update article" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { admin, errorResponse } = await requireAdminApi("blog:delete");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const existing = await prisma.blogPost.delete({ where: { id: params.id } });
    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: "BLOG_DELETE",
      entityType: "BlogPost",
      entityId: existing.id,
      summary: `Deleted article "${existing.title}"`,
      ipAddress: getClientIp(req),
    });
    revalidatePath("/blog");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete article" }, { status: 500 });
  }
}
