export type ProductCategory = "quan-ao" | "giay-dep" | "tui-xach";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ProductCategory;
  description: string;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
};

export type ProductQuery = {
  q?: string;
  category?: ProductCategory | "";
  min?: number;
  max?: number;
  color?: string;
  size?: string;
  sort?: "newest" | "price_asc" | "price_desc";
  page?: number;
  pageSize?: number;
};
