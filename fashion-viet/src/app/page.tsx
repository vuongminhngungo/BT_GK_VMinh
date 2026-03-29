import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABEL } from "@/lib/constants";
import { getFeaturedProducts } from "@/lib/products";

const categories = [
  { slug: "quan-ao", image: "https://picsum.photos/id/1005/900/900" },
  { slug: "giay-dep", image: "https://picsum.photos/id/101/900/900" },
  { slug: "tui-xach", image: "https://picsum.photos/id/152/900/900" },
] as const;

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts(8);

  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-2xl bg-black text-white">
        <div className="grid items-center gap-4 md:grid-cols-2">
          <div className="space-y-5 p-8 md:p-12">
            <p className="text-sm uppercase tracking-[0.2em] text-red-200">
              Bộ sưu tập mới
            </p>
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">
              Nâng tầm phong cách cùng Fashion Viet
            </h1>
            <p className="max-w-lg text-zinc-300">
              Khám phá quần áo, giày dép và túi xách với thiết kế tối giản, hiện
              đại, sang trọng.
            </p>
            <Link href="/products">
              <Button className="bg-[#7a1f2a] text-white hover:bg-[#651924]">
                Mua ngay
              </Button>
            </Link>
          </div>

          <div className="relative aspect-[4/3] w-full">
            <Image
              src="https://picsum.photos/id/103/1200/900"
              alt="Banner thời trang"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Danh mục nổi bật</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="group relative overflow-hidden rounded-xl"
            >
              <div className="relative aspect-square">
                <Image
                  src={category.image}
                  alt={CATEGORY_LABEL[category.slug]}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-black/35" />
              <p className="absolute bottom-4 left-4 text-xl font-semibold text-white">
                {CATEGORY_LABEL[category.slug]}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Sản phẩm nổi bật</h2>
          <Link
            href="/products"
            className="text-sm font-semibold text-[#7a1f2a] hover:underline"
          >
            Xem tất cả
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border p-6">
          <p className="text-sm uppercase tracking-widest text-[#7a1f2a]">
            Flash Sale
          </p>
          <h3 className="mt-2 text-2xl font-bold">Giảm đến 40%</h3>
          <p className="mt-2 text-zinc-600">
            Số lượng có hạn trong tuần này cho các sản phẩm bán chạy.
          </p>
        </article>

        <article className="rounded-xl border p-6">
          <p className="text-sm uppercase tracking-widest text-[#7a1f2a]">
            New Arrival
          </p>
          <h3 className="mt-2 text-2xl font-bold">Hàng mới về mỗi ngày</h3>
          <p className="mt-2 text-zinc-600">
            Cập nhật liên tục các thiết kế thời trang mới nhất.
          </p>
        </article>
      </section>
    </div>
  );
}
