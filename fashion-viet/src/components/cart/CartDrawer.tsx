"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cartStore";

export function CartDrawer({ children }: { children: ReactNode }) {
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice());

  return (
    <Sheet>
      <SheetTrigger
        nativeButton={false}
        render={<div className="inline-flex" />}
      >
        {children}
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-md">
        <SheetHeader>
          <SheetTitle>Giỏ hàng của bạn</SheetTitle>
        </SheetHeader>

        <div className="mt-4 space-y-3">
          {items.length === 0 ? (
            <p className="text-sm text-zinc-500">
              Chưa có sản phẩm nào trong giỏ hàng.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}_${item.color}_${item.size}`}
                className="rounded-lg border p-3 text-sm"
              >
                <p className="line-clamp-1 font-semibold">{item.name}</p>
                <p className="text-zinc-500">
                  {item.color} / {item.size} × {item.quantity}
                </p>
                <p className="font-bold">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))
          )}
        </div>

        <div className="mt-6 border-t pt-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span>Tổng cộng</span>
            <span className="font-bold">{formatPrice(totalPrice)}</span>
          </div>

          <div className="grid gap-2">
            <Link href="/cart">
              <Button variant="outline" className="w-full">
                Xem giỏ hàng
              </Button>
            </Link>
            <Link href="/checkout">
              <Button className="w-full bg-[#7a1f2a] text-white hover:bg-[#651924]">
                Thanh toán
              </Button>
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
