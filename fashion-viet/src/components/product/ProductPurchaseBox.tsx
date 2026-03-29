"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";

export function ProductPurchaseBox({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [color, setColor] = useState(product.colors[0] ?? "Mặc định");
  const [size, setSize] = useState(product.sizes[0] ?? "Mặc định");
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-5 rounded-xl border p-5">
      <h1 className="text-2xl font-bold md:text-3xl">{product.name}</h1>
      <p className="text-2xl font-bold text-[#7a1f2a]">
        {formatPrice(product.price)}
      </p>
      <p className="leading-relaxed text-zinc-600">{product.description}</p>

      <div>
        <p className="mb-2 text-sm font-semibold">Màu sắc</p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setColor(value)}
              className={`rounded-md border px-3 py-1.5 text-sm transition ${
                color === value
                  ? "border-[#7a1f2a] bg-[#7a1f2a] text-white"
                  : "border-zinc-300 hover:border-zinc-600"
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold">Kích cỡ</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setSize(value)}
              className={`rounded-md border px-3 py-1.5 text-sm transition ${
                size === value
                  ? "border-black bg-black text-white"
                  : "border-zinc-300 hover:border-zinc-600"
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
        >
          -
        </Button>
        <span className="min-w-8 text-center font-semibold">{quantity}</span>
        <Button
          variant="outline"
          onClick={() => setQuantity((prev) => prev + 1)}
        >
          +
        </Button>
      </div>

      <Button
        className="w-full bg-[#7a1f2a] text-white hover:bg-[#651924]"
        onClick={() => {
          addItem({
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0] ?? "https://picsum.photos/id/97/800/800",
            price: product.price,
            color,
            size,
            quantity,
          });

          alert("Đã thêm sản phẩm vào giỏ hàng");
        }}
      >
        Thêm vào giỏ
      </Button>
    </div>
  );
}
