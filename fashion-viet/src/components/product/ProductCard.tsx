import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { formatPrice } from "@/lib/format";
import { CATEGORY_LABEL } from "@/lib/constants";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="overflow-hidden border border-zinc-200 py-0 transition-all hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.images[0] ?? "https://picsum.photos/id/96/800/800"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      </Link>

      <CardContent className="space-y-2 p-4">
        <p className="text-xs uppercase tracking-wider text-[#7a1f2a]">
          {CATEGORY_LABEL[product.category] ?? product.category}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 font-semibold hover:text-[#7a1f2a]"
        >
          {product.name}
        </Link>
        <p className="text-base font-bold">{formatPrice(product.price)}</p>
      </CardContent>

      <CardFooter className="border-0 bg-transparent p-4 pt-0">
        <Link href={`/products/${product.slug}`} className="w-full">
          <Button className="w-full bg-[#7a1f2a] text-white hover:bg-[#651924]">
            Xem chi tiết
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
