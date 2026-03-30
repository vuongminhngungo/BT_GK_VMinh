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
      <section className="animate-fade-in overflow-hidden rounded-3xl bg-black text-white shadow-2xl">
        <div className="grid items-center gap-4 md:grid-cols-2">
          <div className="animate-fade-up space-y-6 p-8 md:p-14">
            <p className="text-sm uppercase tracking-[0.2em] text-red-200">
              Bộ sưu tập mới
            </p>
            <h1 className="display-title text-4xl leading-[1.05] font-semibold md:text-6xl xl:text-7xl">
              Nâng tầm phong cách cùng Fashion Viet
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-zinc-300 md:text-lg">
              Khám phá quần áo, giày dép và túi xách với thiết kế tối giản, hiện
              đại, sang trọng.
            </p>
            <Link href="/products">
              <Button className="h-11 rounded-full bg-[#7a1f2a] px-6 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#651924] hover:shadow-lg">
                Mua ngay
              </Button>
            </Link>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="https://picsum.photos/id/103/1200/900"
              alt="Banner thời trang"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
              priority
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="display-title mb-5 text-3xl font-semibold md:text-4xl">
          Danh mục nổi bật
        </h2>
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
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-black/35" />
              <p className="absolute bottom-4 left-4 text-2xl font-semibold tracking-tight text-white">
                {CATEGORY_LABEL[category.slug]}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="display-title text-3xl font-semibold md:text-4xl">
            Sản phẩm nổi bật
          </h2>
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
        <article className="rounded-2xl border border-zinc-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-sm uppercase tracking-widest text-[#7a1f2a]">
            Flash Sale
          </p>
          <h3 className="display-title mt-2 text-3xl font-semibold">
            Giảm đến 40%
          </h3>
          <p className="mt-2 text-zinc-600">
            Số lượng có hạn trong tuần này cho các sản phẩm bán chạy.
          </p>
        </article>

        <article className="rounded-2xl border border-zinc-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-sm uppercase tracking-widest text-[#7a1f2a]">
            New Arrival
          </p>
          <h3 className="display-title mt-2 text-3xl font-semibold">
            Hàng mới về mỗi ngày
          </h3>
          <p className="mt-2 text-zinc-600">
            Cập nhật liên tục các thiết kế thời trang mới nhất.
          </p>
        </article>
      </section>
    </div>
  );
}
