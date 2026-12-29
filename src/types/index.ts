export interface ProductImageDTO {
  id: string;
  url: string;
  alt: string | null;
  isPrimary: boolean;
  sortOrder: number;
}

export interface ProductCategoryDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  heroImage: string | null;
}

export interface ProductDTO {
  id: string;
  sku: string;
  name: string;
  slug: string;
  categoryId: string;
  category: ProductCategoryDTO;
  shortSummary: string | null;
  description: string;
  goldType: string;
  goldPurity: string;
  diamondCarat: number | null;
  diamondColour: string | null;
  diamondClarity: string | null;
  jewelleryWeight: number | null;
  settingType: string | null;
  specifications: string | null;
  price: number | null;
  discountPrice: number | null;
  currency: string;
  priceVisible: boolean;
  displayPriceEnabled?: boolean;
  stockStatus: string;
  stockQty: number;
  certification: string | null;
  isFeatured: boolean;
  isNewArrival: boolean;
  isPublished: boolean;
  isSampleData: boolean;
  viewsCount: number;
  sequence360: string | null;
  images: ProductImageDTO[];
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface BlogPostDTO {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  category: { id: string; name: string; slug: string };
  authorName: string;
  authorTitle: string | null;
  seoTitle: string | null;
  metaDescription: string | null;
  readingTimeMin: number;
  status: string;
  isFeatured: boolean;
  isSampleData: boolean;
  publishedAt: string | Date | null;
  viewsCount: number;
  tags: { tag: { id: string; name: string; slug: string } }[];
}
