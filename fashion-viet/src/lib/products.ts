import { db } from "@/lib/prisma";
import type { Product, ProductQuery } from "@/types";

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item));
}

function normalizeProduct(raw: {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: string;
  description: string;
  images: unknown;
  colors: unknown;
  sizes: unknown;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
}): Product {
  return {
    ...raw,
    category: raw.category as Product["category"],
    images: toStringArray(raw.images),
    colors: toStringArray(raw.colors),
    sizes: toStringArray(raw.sizes),
  };
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const items = await db.product.findMany({
    take: limit,
    orderBy: { createdAt: "desc" },
  });

  return items.map(normalizeProduct);
}

export async function getProducts(query: ProductQuery) {
  const {
    q,
    category,
    min = 0,
    max = 10_000_000,
    color,
    size,
    sort = "newest",
    page = 1,
    pageSize = 12,
  } = query;

  const where = {
    ...(q
      ? {
          OR: [{ name: { contains: q } }, { description: { contains: q } }],
        }
      : {}),
    ...(category ? { category } : {}),
    price: {
      gte: min,
      lte: max,
    },
  };

  const orderBy =
    sort === "price_asc"
      ? { price: "asc" as const }
      : sort === "price_desc"
        ? { price: "desc" as const }
        : { createdAt: "desc" as const };

  const products = (await db.product.findMany({ where, orderBy })).map(
    normalizeProduct,
  );

  const filtered: Product[] = products.filter((item: Product) => {
    const passColor = color ? item.colors.includes(color) : true;
    const passSize = size ? item.sizes.includes(size) : true;
    return passColor && passSize;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    products: filtered.slice(start, start + pageSize),
    total,
    totalPages,
    page: safePage,
    pageSize,
  };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const item = await db.product.findUnique({ where: { slug } });
  if (!item) return null;
  return normalizeProduct(item);
}

export async function getRelatedProducts(
  category: string,
  excludeSlug: string,
) {
  const items = await db.product.findMany({
    where: {
      category,
      NOT: { slug: excludeSlug },
    },
    take: 4,
    orderBy: { createdAt: "desc" },
  });

  return items.map(normalizeProduct);
}
