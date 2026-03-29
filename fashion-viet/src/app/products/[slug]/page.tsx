import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductImageCarousel } from "@/components/product/ProductImageCarousel";
import { ProductPurchaseBox } from "@/components/product/ProductPurchaseBox";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(
    product.category,
    product.slug,
  );

  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-2">
        <ProductImageCarousel images={product.images} name={product.name} />
        <ProductPurchaseBox product={product} />
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Sản phẩm liên quan</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map(
            (item: Awaited<ReturnType<typeof getRelatedProducts>>[number]) => (
              <ProductCard key={item.id} product={item} />
            ),
          )}
        </div>
      </section>
    </div>
  );
}
