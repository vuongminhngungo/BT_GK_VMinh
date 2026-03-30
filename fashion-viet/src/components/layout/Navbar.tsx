"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Shirt, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { useCartStore } from "@/store/cartStore";

export function Navbar() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="glass sticky top-0 z-50 border-b border-zinc-200/80">
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="group flex items-center gap-2 font-semibold tracking-[0.12em]"
        >
          <Shirt className="size-5 text-[#7a1f2a]" />
          <span className="text-sm transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-base">
            FASHION VIET
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-[13px] uppercase tracking-[0.16em] md:flex">
          <Link
            href="/"
            className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#7a1f2a]"
          >
            Trang chủ
          </Link>
          <Link
            href="/products"
            className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#7a1f2a]"
          >
            Sản phẩm
          </Link>
          <Link
            href="/login"
            className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#7a1f2a]"
          >
            Đăng nhập
          </Link>
          <Link
            href="/register"
            className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#7a1f2a]"
          >
            Đăng ký
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <form
            className="hidden items-center gap-2 lg:flex"
            onSubmit={(event) => {
              event.preventDefault();
              const q = keyword.trim();
              router.push(
                q ? `/products?q=${encodeURIComponent(q)}` : "/products",
              );
            }}
          >
            <Input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Tìm sản phẩm..."
              className="h-9 w-56 rounded-full border-zinc-300 bg-white/80"
            />
            <Button
              type="submit"
              size="icon"
              variant="outline"
              aria-label="Tìm kiếm"
            >
              <Search />
            </Button>
          </form>

          <CartDrawer>
            <Button
              variant="outline"
              className="h-9 gap-2 rounded-full border-zinc-300 bg-white/80 px-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span
                suppressHydrationWarning
                className="rounded-full bg-[#7a1f2a] px-2 py-0.5 text-xs text-white"
              >
                {totalItems}
              </span>
            </Button>
          </CartDrawer>

          <Link href="/login" className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Tài khoản">
              <User className="size-4" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
