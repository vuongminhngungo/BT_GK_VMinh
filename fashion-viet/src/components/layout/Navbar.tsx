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
  const totalItems = useCartStore((state) => state.totalItems());

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-wide"
        >
          <Shirt className="size-5 text-[#7a1f2a]" />
          <span>FASHION VIET</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm md:flex">
          <Link href="/" className="transition-colors hover:text-[#7a1f2a]">
            Trang chủ
          </Link>
          <Link
            href="/products"
            className="transition-colors hover:text-[#7a1f2a]"
          >
            Sản phẩm
          </Link>
          <Link
            href="/login"
            className="transition-colors hover:text-[#7a1f2a]"
          >
            Đăng nhập
          </Link>
          <Link
            href="/register"
            className="transition-colors hover:text-[#7a1f2a]"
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
              className="w-56"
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
            <Button variant="outline" className="gap-2">
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              {totalItems > 0 ? (
                <span className="rounded-full bg-[#7a1f2a] px-2 py-0.5 text-xs text-white">
                  {totalItems}
                </span>
              ) : null}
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
