export function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-800 bg-black text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <h3 className="display-title text-2xl font-semibold tracking-wide">
            FASHION VIET
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-300">
            Thời trang hiện đại, tinh gọn và đậm cá tính Việt.
          </p>
        </div>

        <div>
          <h3 className="text-base font-semibold tracking-wide">
            Hỗ trợ khách hàng
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            <li>Chính sách đổi trả 7 ngày</li>
            <li>Giao hàng toàn quốc</li>
            <li>Tư vấn chọn size miễn phí</li>
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold tracking-wide">Liên hệ</h3>
          <p className="mt-3 text-sm text-zinc-300">
            Email: support@fashionviet.vn
          </p>
          <p className="text-sm text-zinc-300">Hotline: 0909 123 456</p>
        </div>
      </div>
    </footer>
  );
}
