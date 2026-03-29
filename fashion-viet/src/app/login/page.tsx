"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-md space-y-4 rounded-xl border p-6">
      <h1 className="text-2xl font-bold">Đăng nhập</h1>
      <p className="text-sm text-zinc-500">
        Trang đăng nhập mô phỏng, không kết nối backend.
      </p>
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Mật khẩu" />
      <Button
        className="w-full bg-black text-white hover:bg-zinc-800"
        onClick={() => {
          alert("Đăng nhập thành công (mock)");
          router.push("/");
        }}
      >
        Đăng nhập
      </Button>
    </div>
  );
}
