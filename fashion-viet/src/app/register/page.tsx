"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-md space-y-4 rounded-xl border p-6">
      <h1 className="text-2xl font-bold">Đăng ký</h1>
      <p className="text-sm text-zinc-500">
        Tạo tài khoản nhanh (mock), chưa kết nối hệ thống xác thực thật.
      </p>
      <Input placeholder="Họ và tên" />
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Mật khẩu" />
      <Button
        className="w-full bg-[#7a1f2a] text-white hover:bg-[#651924]"
        onClick={() => {
          alert("Đăng ký thành công (mock)");
          router.push("/login");
        }}
      >
        Tạo tài khoản
      </Button>
    </div>
  );
}
