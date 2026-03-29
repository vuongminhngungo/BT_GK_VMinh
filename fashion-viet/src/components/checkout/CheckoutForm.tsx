"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { placeOrderAction, type PlaceOrderState } from "@/app/actions/order";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cartStore";

const initialState: PlaceOrderState = {
  ok: false,
  message: "",
  orderCode: "",
};

export function CheckoutForm() {
  const [state, formAction, pending] = useActionState(
    placeOrderAction,
    initialState,
  );
  const router = useRouter();

  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    if (state.ok && state.orderCode) {
      alert(`Đặt hàng thành công. Mã đơn: ${state.orderCode}`);
      clearCart();
      router.push(`/thank-you?order=${state.orderCode}`);
    }
  }, [state, clearCart, router]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <form action={formAction} className="space-y-4 rounded-xl border p-5">
        <h2 className="text-xl font-bold">Thông tin giao hàng</h2>

        <Input name="fullName" placeholder="Họ và tên" required />
        <Input name="phone" placeholder="Số điện thoại" required />
        <Input name="email" type="email" placeholder="Email" />
        <Input name="address" placeholder="Địa chỉ giao hàng" required />

        {!state.ok && state.message ? (
          <p className="text-sm text-red-700">{state.message}</p>
        ) : null}

        <Button
          type="submit"
          disabled={pending}
          className="w-full bg-[#7a1f2a] text-white hover:bg-[#651924]"
        >
          {pending ? "Đang xử lý..." : "Đặt hàng"}
        </Button>
      </form>

      <aside className="h-fit rounded-xl border p-5">
        <h3 className="text-lg font-bold">Tóm tắt đơn hàng</h3>

        {items.length === 0 ? (
          <p className="mt-3 text-sm text-zinc-500">
            Chưa có sản phẩm trong giỏ.
          </p>
        ) : (
          <div className="mt-3 space-y-2 text-sm">
            {items.map((item) => (
              <div
                key={`${item.productId}_${item.color}_${item.size}`}
                className="flex items-start justify-between gap-3"
              >
                <span className="line-clamp-2">
                  {item.name} ({item.color}/{item.size}) × {item.quantity}
                </span>
                <span className="shrink-0 font-semibold">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 border-t pt-3 text-base font-bold">
          Tổng: {formatPrice(totalPrice)}
        </div>
      </aside>
    </div>
  );
}
