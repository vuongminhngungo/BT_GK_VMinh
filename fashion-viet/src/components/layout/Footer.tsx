export function Footer() {
  return (
    <footer className="mt-16 border-t bg-black text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h3 className="font-semibold tracking-wide">FASHION VIET</h3>
          <p className="mt-2 text-sm text-zinc-300">
            Thời trang hiện đại, tinh gọn và đậm cá tính Việt.
          </p>
        </div>

        <div>
          <h3 className="font-semibold tracking-wide">Hỗ trợ khách hàng</h3>
          <ul className="mt-2 space-y-1 text-sm text-zinc-300">
            <li>Chính sách đổi trả 7 ngày</li>
            <li>Giao hàng toàn quốc</li>
            <li>Tư vấn chọn size miễn phí</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold tracking-wide">Liên hệ</h3>
          <p className="mt-2 text-sm text-zinc-300">
            Email: support@fashionviet.vn
          </p>
          <p className="text-sm text-zinc-300">Hotline: 0909 123 456</p>
        </div>
      </div>
    </footer>
  );
}
