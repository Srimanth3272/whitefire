import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  const [
    totalProducts,
    publishedProducts,
    draftProducts,
    totalBlogs,
    publishedBlogs,
    totalEnquiries,
    newEnquiries,
    totalSubscribers,
    recentEnquiries,
    popularProducts,
    recentLogs,
    recentPriceChanges,
    categories,
  ] = await Promise.all([
    prisma.product.count({ where: { isArchived: false } }),
    prisma.product.count({ where: { isPublished: true, isArchived: false } }),
    prisma.product.count({ where: { isPublished: false, isArchived: false } }),
    prisma.blogPost.count(),
    prisma.blogPost.count({ where: { status: "PUBLISHED" } }),
    prisma.enquiry.count(),
    prisma.enquiry.count({ where: { status: "NEW" } }),
    prisma.newsletterSubscriber.count({ where: { isActive: true } }),
    prisma.enquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { product: { select: { name: true, sku: true } } },
    }),
    prisma.product.findMany({
      where: { isArchived: false },
      orderBy: { viewsCount: "desc" },
      take: 5,
      include: { category: { select: { name: true } }, images: { where: { isPrimary: true }, take: 1 } },
    }),
    prisma.adminActivityLog.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.productPriceHistory.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { product: { select: { name: true, sku: true } } },
    }),
    prisma.productCategory.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { displayOrder: "asc" },
    }),
  ]);

  const enquiriesByStatusRaw = await prisma.enquiry.groupBy({
    by: ["status"],
    _count: { status: true },
  });

  return NextResponse.json({
    metrics: {
      totalProducts,
      publishedProducts,
      draftProducts,
      totalBlogs,
      publishedBlogs,
      totalEnquiries,
      newEnquiries,
      totalSubscribers,
    },
    recentEnquiries,
    popularProducts,
    recentLogs,
    recentPriceChanges,
    categoryChart: categories.map((c) => ({ name: c.name.replace(" Jewellery", ""), products: c._count.products })),
    enquiryChart: enquiriesByStatusRaw.map((e) => ({ status: e.status, count: e._count.status })),
  });
}
