import { db } from "@/lib/prisma";
import type { Product, ProductQuery } from "@/types";

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "fallback-1",
    slug: "ao-so-mi-lua-do-do-cao-cap",
    name: "Áo sơ mi lụa đỏ đô cao cấp",
    price: 890000,
    category: "quan-ao",
    description:
      "Chất liệu lụa mềm mịn, form đứng dáng, phù hợp đi làm hoặc dự tiệc nhẹ.",
    images: [
      "https://picsum.photos/id/21/800/800",
      "https://picsum.photos/id/22/800/800",
      "https://picsum.photos/id/23/800/800",
    ],
    colors: ["Đỏ đô", "Đen", "Trắng"],
    sizes: ["S", "M", "L"],
    stock: 40,
  },
  {
    id: "fallback-2",
    slug: "ao-thun-oversize-unisex-basic",
    name: "Áo thun oversize unisex basic",
    price: 320000,
    category: "quan-ao",
    description:
      "Áo thun cotton 2 chiều co giãn nhẹ, thoáng mát, phong cách tối giản hiện đại.",
    images: [
      "https://picsum.photos/id/24/800/800",
      "https://picsum.photos/id/25/800/800",
      "https://picsum.photos/id/26/800/800",
    ],
    colors: ["Trắng", "Đen", "Xám"],
    sizes: ["M", "L", "XL"],
    stock: 55,
  },
  {
    id: "fallback-3",
    slug: "giay-sneaker-da-tron-phoi-do",
    name: "Giày sneaker da trơn phối đỏ",
    price: 1380000,
    category: "giay-dep",
    description:
      "Sneaker da tổng hợp cao cấp, đế êm, phù hợp di chuyển cả ngày.",
    images: [
      "https://picsum.photos/id/45/800/800",
      "https://picsum.photos/id/46/800/800",
      "https://picsum.photos/id/47/800/800",
    ],
    colors: ["Trắng", "Đen", "Đỏ đô"],
    sizes: ["38", "39", "40", "41", "42"],
    stock: 42,
  },
  {
    id: "fallback-4",
    slug: "giay-loafer-da-bong-cao-cap",
    name: "Giày loafer da bóng cao cấp",
    price: 1590000,
    category: "giay-dep",
    description:
      "Loafer sang trọng, form gọn chân, hợp phong cách smart-casual.",
    images: [
      "https://picsum.photos/id/48/800/800",
      "https://picsum.photos/id/49/800/800",
      "https://picsum.photos/id/50/800/800",
    ],
    colors: ["Đen", "Nâu"],
    sizes: ["39", "40", "41", "42", "43"],
    stock: 20,
  },
  {
    id: "fallback-5",
    slug: "tui-tote-canvas-toi-gian",
    name: "Túi tote canvas tối giản",
    price: 430000,
    category: "tui-xach",
    description:
      "Túi tote form đứng, sức chứa lớn, phù hợp đi làm hoặc đi học.",
    images: [
      "https://picsum.photos/id/69/800/800",
      "https://picsum.photos/id/70/800/800",
      "https://picsum.photos/id/71/800/800",
    ],
    colors: ["Đen", "Trắng", "Be"],
    sizes: ["Free size"],
    stock: 80,
  },
  {
    id: "fallback-6",
    slug: "tui-deo-cheo-mini-fashion",
    name: "Túi đeo chéo mini fashion",
    price: 790000,
    category: "tui-xach",
    description:
      "Thiết kế nhỏ gọn, dây đeo điều chỉnh linh hoạt, phong cách trẻ trung.",
    images: [
      "https://picsum.photos/id/72/800/800",
      "https://picsum.photos/id/73/800/800",
      "https://picsum.photos/id/74/800/800",
    ],
    colors: ["Đỏ đô", "Đen", "Trắng"],
    sizes: ["Free size"],
    stock: 45,
  },
];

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
  try {
    const items = await db.product.findMany({
      take: limit,
      orderBy: { createdAt: "desc" },
    });

    return items.map(normalizeProduct);
  } catch {
    return FALLBACK_PRODUCTS.slice(0, limit);
  }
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

  let products: Product[];
  try {
    products = (await db.product.findMany({ where, orderBy })).map(
      normalizeProduct,
    );
  } catch {
    products = [...FALLBACK_PRODUCTS];
  }

  const filtered: Product[] = products.filter((item: Product) => {
    const passCategory = category ? item.category === category : true;
    const passText = q
      ? item.name.toLowerCase().includes(q.toLowerCase()) ||
        item.description.toLowerCase().includes(q.toLowerCase())
      : true;
    const passPrice = item.price >= min && item.price <= max;
    const passColor = color ? item.colors.includes(color) : true;
    const passSize = size ? item.sizes.includes(size) : true;

    return passCategory && passText && passPrice && passColor && passSize;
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
  try {
    const item = await db.product.findUnique({ where: { slug } });
    if (!item) return null;
    return normalizeProduct(item);
  } catch {
    return FALLBACK_PRODUCTS.find((item) => item.slug === slug) ?? null;
  }
}

export async function getRelatedProducts(
  category: string,
  excludeSlug: string,
) {
  try {
    const items = await db.product.findMany({
      where: {
        category,
        NOT: { slug: excludeSlug },
      },
      take: 4,
      orderBy: { createdAt: "desc" },
    });

    return items.map(normalizeProduct);
  } catch {
    return FALLBACK_PRODUCTS.filter(
      (item) => item.category === category && item.slug !== excludeSlug,
    ).slice(0, 4);
  }
}
