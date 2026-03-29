import Link from "next/link";

type ThankYouPageProps = {
  searchParams: Promise<{ order?: string }>;
};

export default async function ThankYouPage({
  searchParams,
}: ThankYouPageProps) {
  const { order } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border p-8 text-center">
      <h1 className="text-3xl font-bold">Cảm ơn bạn đã đặt hàng!</h1>
      <p className="mt-3 text-zinc-600">
        Đơn hàng đã được ghi nhận và đang chờ xác nhận từ hệ thống.
      </p>
      {order ? (
        <p className="mt-2 font-semibold">Mã đơn hàng: {order}</p>
      ) : null}
      <Link
        href="/products"
        className="mt-6 inline-block text-[#7a1f2a] hover:underline"
      >
        Tiếp tục mua sắm
      </Link>
    </div>
  );
}
