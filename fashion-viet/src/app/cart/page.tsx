"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice());
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Giỏ hàng</h1>

      {items.length === 0 ? (
        <div className="rounded-xl border p-8 text-center">
          <p className="text-zinc-600">Giỏ hàng của bạn đang trống.</p>
          <Link
            href="/products"
            className="mt-3 inline-block text-[#7a1f2a] hover:underline"
          >
            Tiếp tục mua sắm
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={`${item.productId}_${item.color}_${item.size}`}
                className="grid grid-cols-[90px_1fr] gap-3 rounded-xl border p-3"
              >
                <div className="relative h-[90px] w-[90px] overflow-hidden rounded-md">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-zinc-500">
                    {item.color} / {item.size}
                  </p>
                  <p className="font-bold">{formatPrice(item.price)}</p>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.color,
                          item.size,
                          Math.max(0, item.quantity - 1),
                        )
                      }
                    >
                      -
                    </Button>
                    <span className="min-w-6 text-center">{item.quantity}</span>
                    <Button
                      variant="outline"
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.color,
                          item.size,
                          item.quantity + 1,
                        )
                      }
                    >
                      +
                    </Button>
                    <Button
                      variant="ghost"
                      className="text-red-700 hover:text-red-800"
                      onClick={() =>
                        removeItem(item.productId, item.color, item.size)
                      }
                    >
                      Xóa
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-xl border p-4">
            <h2 className="text-lg font-bold">Tóm tắt đơn hàng</h2>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span>Tổng tiền</span>
              <span className="font-bold">{formatPrice(totalPrice)}</span>
            </div>
            <Link href="/checkout" className="mt-4 block">
              <Button className="w-full bg-[#7a1f2a] text-white hover:bg-[#651924]">
                Thanh toán
              </Button>
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
