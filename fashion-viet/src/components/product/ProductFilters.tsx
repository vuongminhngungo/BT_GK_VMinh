import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COLOR_OPTIONS, SIZE_OPTIONS } from "@/lib/constants";

type ProductFiltersProps = {
  initial: Record<string, string | undefined>;
};

export function ProductFilters({ initial }: ProductFiltersProps) {
  return (
    <form
      className="grid gap-3 rounded-xl border p-4 md:grid-cols-6"
      method="GET"
    >
      <Input
        name="q"
        defaultValue={initial.q}
        placeholder="Tìm theo tên..."
        className="md:col-span-2"
      />

      <select
        name="category"
        defaultValue={initial.category ?? ""}
        className="h-8 rounded-lg border border-input px-2.5 text-sm"
      >
        <option value="">Danh mục</option>
        <option value="quan-ao">Quần áo</option>
        <option value="giay-dep">Giày dép</option>
        <option value="tui-xach">Túi xách</option>
      </select>

      <Input
        name="min"
        type="number"
        defaultValue={initial.min ?? ""}
        placeholder="Giá từ"
      />
      <Input
        name="max"
        type="number"
        defaultValue={initial.max ?? ""}
        placeholder="Giá đến"
      />

      <select
        name="sort"
        defaultValue={initial.sort ?? "newest"}
        className="h-8 rounded-lg border border-input px-2.5 text-sm"
      >
        <option value="newest">Mới nhất</option>
        <option value="price_asc">Giá tăng dần</option>
        <option value="price_desc">Giá giảm dần</option>
      </select>

      <select
        name="color"
        defaultValue={initial.color ?? ""}
        className="h-8 rounded-lg border border-input px-2.5 text-sm"
      >
        <option value="">Màu sắc</option>
        {COLOR_OPTIONS.map((color) => (
          <option key={color} value={color}>
            {color}
          </option>
        ))}
      </select>

      <select
        name="size"
        defaultValue={initial.size ?? ""}
        className="h-8 rounded-lg border border-input px-2.5 text-sm"
      >
        <option value="">Kích cỡ</option>
        {SIZE_OPTIONS.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>

      <Button className="md:col-span-6 bg-black text-white hover:bg-zinc-800">
        Lọc sản phẩm
      </Button>
    </form>
  );
}
