import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFilters } from "@/components/product/ProductFilters";
import { Button } from "@/components/ui/button";
import { getProducts } from "@/lib/products";

type ProductsPageProps = {
  searchParams: Promise<Record<string, string | undefined>>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;

  const page = Number(params.page ?? "1");
  const data = await getProducts({
    q: params.q,
    category:
      (params.category as "quan-ao" | "giay-dep" | "tui-xach" | "") ?? "",
    min: params.min ? Number(params.min) : 0,
    max: params.max ? Number(params.max) : 10_000_000,
    color: params.color,
    size: params.size,
    sort: (params.sort as "newest" | "price_asc" | "price_desc") ?? "newest",
    page: Number.isNaN(page) ? 1 : page,
    pageSize: 12,
  });

  const buildHref = (nextPage: number) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) query.set(key, value);
    });
    query.set("page", String(nextPage));
    return `/products?${query.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Tất cả sản phẩm</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Tìm kiếm, lọc và chọn sản phẩm phù hợp phong cách của bạn.
        </p>
      </div>

      <ProductFilters initial={params} />

      {data.products.length === 0 ? (
        <div className="rounded-xl border p-8 text-center text-zinc-600">
          Không tìm thấy sản phẩm phù hợp bộ lọc.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="flex items-center justify-center gap-2">
        <Link href={buildHref(Math.max(1, data.page - 1))}>
          <Button variant="outline" disabled={data.page <= 1}>
            Trang trước
          </Button>
        </Link>
        <span className="text-sm text-zinc-600">
          Trang {data.page}/{data.totalPages}
        </span>
        <Link href={buildHref(Math.min(data.totalPages, data.page + 1))}>
          <Button variant="outline" disabled={data.page >= data.totalPages}>
            Trang sau
          </Button>
        </Link>
      </div>
    </div>
  );
}
