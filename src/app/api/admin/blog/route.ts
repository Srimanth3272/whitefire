import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAdminActivity, requireAdminApi } from "@/lib/auth";
import { estimateReadingTime, slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";

const createBlogSchema = z.object({
  title: z.string().min(4),
  slug: z.string().optional(),
  excerpt: z.string().min(10),
  content: z.string().min(20),
  coverImage: z.string().nullable().optional(),
  categoryId: z.string().min(1),
  authorName: z.string().optional(),
  authorTitle: z.string().optional(),
  seoTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  status: z.enum(["DRAFT", "SCHEDULED", "PUBLISHED"]).default("DRAFT"),
  scheduledFor: z.string().nullable().optional(),
  isFeatured: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
});

export async function GET() {
  const { errorResponse } = await requireAdminApi("blog:read");
  if (errorResponse) return errorResponse;

  const [posts, categories, tags] = await Promise.all([
    prisma.blogPost.findMany({
      include: { category: true, tags: { include: { tag: true } } },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.blogCategory.findMany({ orderBy: { name: "asc" } }),
    prisma.blogTag.findMany({ orderBy: { name: "asc" } }),
  ]);

  return NextResponse.json({ posts, categories, tags });
}

export async function POST(req: Request) {
  const { admin, errorResponse } = await requireAdminApi("blog:write");
  if (errorResponse || !admin) return errorResponse!;

  try {
    const body = await req.json();
    const parsed = createBlogSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid article" }, { status: 400 });
    }
    const d = parsed.data;
    const baseSlug = slugify(d.slug || d.title);
    const exists = await prisma.blogPost.findUnique({ where: { slug: baseSlug } });
    const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const finalStatus = d.status === "PUBLISHED" && admin.role === "EDITOR" ? "DRAFT" : d.status;

    const post = await prisma.$transaction(async (tx) => {
      const created = await tx.blogPost.create({
        data: {
          title: d.title.trim(),
          slug,
          excerpt: d.excerpt.trim(),
          content: d.content,
          coverImage: d.coverImage || "/images/craftsmanship-bench.jpg",
          categoryId: d.categoryId,
          authorId: admin.id,
          authorName: d.authorName?.trim() || admin.name,
          authorTitle: d.authorTitle?.trim() || admin.title || "WhiteFire Editorial",
          seoTitle: d.seoTitle?.trim() || d.title.trim(),
          metaDescription: d.metaDescription?.trim() || d.excerpt.trim(),
          readingTimeMin: estimateReadingTime(d.content),
          status: finalStatus,
          isFeatured: d.isFeatured ?? false,
          isSampleData: false,
          publishedAt: finalStatus === "PUBLISHED" ? new Date() : null,
          scheduledFor: finalStatus === "SCHEDULED" && d.scheduledFor ? new Date(d.scheduledFor) : null,
        },
      });

      if (d.tags?.length) {
        for (const tagName of d.tags) {
          const clean = tagName.trim();
          if (!clean) continue;
          const tSlug = slugify(clean);
          const tag = await tx.blogTag.upsert({
            where: { slug: tSlug },
            update: {},
            create: { name: clean, slug: tSlug },
          });
          await tx.blogPostTag.create({ data: { postId: created.id, tagId: tag.id } });
        }
      }

      return tx.blogPost.findUnique({
        where: { id: created.id },
        include: { category: true, tags: { include: { tag: true } } },
      });
    });

    await logAdminActivity({
      adminId: admin.id,
      adminName: admin.name,
      action: finalStatus === "PUBLISHED" ? "BLOG_PUBLISH" : "BLOG_CREATE",
      entityType: "BlogPost",
      entityId: post?.id,
      summary: `${finalStatus === "PUBLISHED" ? "Published" : "Saved"} article: ${d.title}`,
      ipAddress: getClientIp(req),
    });

    revalidatePath("/blog");
    revalidatePath("/");

    return NextResponse.json({ post }, { status: 201 });
  } catch (err) {
    console.error("Blog create error:", err);
    return NextResponse.json({ error: "Failed to save article" }, { status: 500 });
  }
}
