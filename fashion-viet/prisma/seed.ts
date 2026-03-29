import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SeedProduct = {
  slug: string;
  name: string;
  price: number;
  category: "quan-ao" | "giay-dep" | "tui-xach";
  description: string;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
};

const products: SeedProduct[] = [
  // 8 QUẦN ÁO
  {
    slug: "ao-so-mi-lua-do-do-cao-cap",
    name: "Áo sơ mi lụa đỏ đô cao cấp",
    price: 890000,
    category: "quan-ao",
    description:
      "Chất liệu lụa mềm mịn, form đứng dáng, phù hợp đi làm hoặc dự tiệc nhẹ.",
    images: [
      "https://picsum.photos/id/21/800/800",
      "https://picsum.photos/id/22/800/800",
      "https://picsum.photos/id/23/800/800",
    ],
    colors: ["Đỏ đô", "Đen", "Trắng"],
    sizes: ["S", "M", "L"],
    stock: 40,
  },
  {
    slug: "ao-thun-oversize-unisex-basic",
    name: "Áo thun oversize unisex basic",
    price: 320000,
    category: "quan-ao",
    description:
      "Áo thun cotton 2 chiều co giãn nhẹ, thoáng mát, phong cách tối giản hiện đại.",
    images: [
      "https://picsum.photos/id/24/800/800",
      "https://picsum.photos/id/25/800/800",
      "https://picsum.photos/id/26/800/800",
    ],
    colors: ["Trắng", "Đen", "Xám"],
    sizes: ["M", "L", "XL"],
    stock: 55,
  },
  {
    slug: "quan-jean-slim-fit-xanh-den",
    name: "Quần jean slim fit xanh đen",
    price: 670000,
    category: "quan-ao",
    description:
      "Quần jean form slim tôn dáng, chất denim dày vừa, đường may chắc chắn.",
    images: [
      "https://picsum.photos/id/27/800/800",
      "https://picsum.photos/id/28/800/800",
      "https://picsum.photos/id/29/800/800",
    ],
    colors: ["Xanh đen", "Đen"],
    sizes: ["28", "29", "30", "31", "32"],
    stock: 38,
  },
  {
    slug: "vay-midi-toi-gian-thanh-lich",
    name: "Váy midi tối giản thanh lịch",
    price: 760000,
    category: "quan-ao",
    description: "Thiết kế midi nữ tính, dễ phối cùng blazer hoặc cardigan.",
    images: [
      "https://picsum.photos/id/30/800/800",
      "https://picsum.photos/id/31/800/800",
      "https://picsum.photos/id/32/800/800",
    ],
    colors: ["Đen", "Kem", "Đỏ đô"],
    sizes: ["S", "M", "L"],
    stock: 24,
  },
  {
    slug: "ao-khoac-blazer-urban-premium",
    name: "Áo khoác blazer urban premium",
    price: 1250000,
    category: "quan-ao",
    description:
      "Blazer cấu trúc vai nhẹ, đường cắt may sắc nét, phong cách thành thị.",
    images: [
      "https://picsum.photos/id/33/800/800",
      "https://picsum.photos/id/34/800/800",
      "https://picsum.photos/id/35/800/800",
    ],
    colors: ["Đen", "Nâu", "Xám"],
    sizes: ["M", "L", "XL"],
    stock: 18,
  },
  {
    slug: "chan-vay-xep-ly-co-dien",
    name: "Chân váy xếp ly cổ điển",
    price: 540000,
    category: "quan-ao",
    description: "Chân váy xếp ly rũ nhẹ, phù hợp công sở và dạo phố.",
    images: [
      "https://picsum.photos/id/36/800/800",
      "https://picsum.photos/id/37/800/800",
      "https://picsum.photos/id/38/800/800",
    ],
    colors: ["Đen", "Be"],
    sizes: ["S", "M", "L"],
    stock: 27,
  },
  {
    slug: "ao-len-cardigan-mong",
    name: "Áo len cardigan mỏng",
    price: 610000,
    category: "quan-ao",
    description:
      "Cardigan sợi mịn, giữ ấm vừa phải, dễ layer nhiều phong cách.",
    images: [
      "https://picsum.photos/id/39/800/800",
      "https://picsum.photos/id/40/800/800",
      "https://picsum.photos/id/41/800/800",
    ],
    colors: ["Kem", "Nâu", "Đỏ đô"],
    sizes: ["M", "L"],
    stock: 33,
  },
  {
    slug: "quan-au-ong-dung-cong-so",
    name: "Quần âu ống đứng công sở",
    price: 720000,
    category: "quan-ao",
    description:
      "Quần âu ống đứng lịch sự, chất liệu chống nhăn nhẹ, mặc cả ngày vẫn thoải mái.",
    images: [
      "https://picsum.photos/id/42/800/800",
      "https://picsum.photos/id/43/800/800",
      "https://picsum.photos/id/44/800/800",
    ],
    colors: ["Đen", "Xám"],
    sizes: ["29", "30", "31", "32", "33"],
    stock: 31,
  },

  // 8 GIÀY DÉP
  {
    slug: "giay-sneaker-da-tron-phoi-do",
    name: "Giày sneaker da trơn phối đỏ",
    price: 1380000,
    category: "giay-dep",
    description:
      "Sneaker da tổng hợp cao cấp, đế êm, phù hợp di chuyển cả ngày.",
    images: [
      "https://picsum.photos/id/45/800/800",
      "https://picsum.photos/id/46/800/800",
      "https://picsum.photos/id/47/800/800",
    ],
    colors: ["Trắng", "Đen", "Đỏ đô"],
    sizes: ["38", "39", "40", "41", "42"],
    stock: 42,
  },
  {
    slug: "giay-loafer-da-bong-cao-cap",
    name: "Giày loafer da bóng cao cấp",
    price: 1590000,
    category: "giay-dep",
    description:
      "Loafer sang trọng, form gọn chân, hợp phong cách smart-casual.",
    images: [
      "https://picsum.photos/id/48/800/800",
      "https://picsum.photos/id/49/800/800",
      "https://picsum.photos/id/50/800/800",
    ],
    colors: ["Đen", "Nâu"],
    sizes: ["39", "40", "41", "42", "43"],
    stock: 20,
  },
  {
    slug: "dep-sandal-day-ngang-hien-dai",
    name: "Dép sandal dây ngang hiện đại",
    price: 520000,
    category: "giay-dep",
    description: "Thiết kế tối giản, đế chống trượt, phù hợp mùa hè năng động.",
    images: [
      "https://picsum.photos/id/51/800/800",
      "https://picsum.photos/id/52/800/800",
      "https://picsum.photos/id/53/800/800",
    ],
    colors: ["Đen", "Trắng"],
    sizes: ["36", "37", "38", "39"],
    stock: 60,
  },
  {
    slug: "giay-cao-got-mui-nhon-thanh-lich",
    name: "Giày cao gót mũi nhọn thanh lịch",
    price: 980000,
    category: "giay-dep",
    description:
      "Mũi nhọn tôn dáng, gót cao vừa phải, phù hợp đi tiệc hoặc công sở.",
    images: [
      "https://picsum.photos/id/54/800/800",
      "https://picsum.photos/id/55/800/800",
      "https://picsum.photos/id/56/800/800",
    ],
    colors: ["Đỏ đô", "Đen", "Kem"],
    sizes: ["35", "36", "37", "38", "39"],
    stock: 26,
  },
  {
    slug: "giay-boots-co-ngan-ca-tinh",
    name: "Giày boots cổ ngắn cá tính",
    price: 1740000,
    category: "giay-dep",
    description: "Boots cổ ngắn chất da lì, đế chắc chắn, phong cách mạnh mẽ.",
    images: [
      "https://picsum.photos/id/57/800/800",
      "https://picsum.photos/id/58/800/800",
      "https://picsum.photos/id/59/800/800",
    ],
    colors: ["Đen", "Nâu"],
    sizes: ["37", "38", "39", "40", "41"],
    stock: 17,
  },
  {
    slug: "giay-the-thao-chay-bo-light",
    name: "Giày thể thao chạy bộ light",
    price: 1290000,
    category: "giay-dep",
    description:
      "Trọng lượng nhẹ, đệm đàn hồi tốt, hỗ trợ chạy bộ và luyện tập hàng ngày.",
    images: [
      "https://picsum.photos/id/60/800/800",
      "https://picsum.photos/id/61/800/800",
      "https://picsum.photos/id/62/800/800",
    ],
    colors: ["Trắng", "Xám", "Đen"],
    sizes: ["39", "40", "41", "42", "43"],
    stock: 48,
  },
  {
    slug: "giay-bup-be-not-vuong-nu",
    name: "Giày búp bê nơ vuông nữ",
    price: 680000,
    category: "giay-dep",
    description: "Giày búp bê mũi vuông, mềm chân, phù hợp đi làm và dạo phố.",
    images: [
      "https://picsum.photos/id/63/800/800",
      "https://picsum.photos/id/64/800/800",
      "https://picsum.photos/id/65/800/800",
    ],
    colors: ["Đen", "Be", "Đỏ đô"],
    sizes: ["35", "36", "37", "38"],
    stock: 36,
  },
  {
    slug: "giay-tay-oxford-lich-lam",
    name: "Giày tây oxford lịch lãm",
    price: 1850000,
    category: "giay-dep",
    description:
      "Oxford da thật, đường may thủ công, phù hợp phong cách formal.",
    images: [
      "https://picsum.photos/id/66/800/800",
      "https://picsum.photos/id/67/800/800",
      "https://picsum.photos/id/68/800/800",
    ],
    colors: ["Đen", "Nâu đậm"],
    sizes: ["39", "40", "41", "42", "43"],
    stock: 15,
  },

  // 8 TÚI XÁCH
  {
    slug: "tui-tote-canvas-toi-gian",
    name: "Túi tote canvas tối giản",
    price: 430000,
    category: "tui-xach",
    description:
      "Túi tote form đứng, sức chứa lớn, phù hợp đi làm hoặc đi học.",
    images: [
      "https://picsum.photos/id/69/800/800",
      "https://picsum.photos/id/70/800/800",
      "https://picsum.photos/id/71/800/800",
    ],
    colors: ["Đen", "Trắng", "Be"],
    sizes: ["Free size"],
    stock: 80,
  },
  {
    slug: "tui-deo-cheo-mini-fashion",
    name: "Túi đeo chéo mini fashion",
    price: 790000,
    category: "tui-xach",
    description:
      "Thiết kế nhỏ gọn, dây đeo điều chỉnh linh hoạt, phong cách trẻ trung.",
    images: [
      "https://picsum.photos/id/72/800/800",
      "https://picsum.photos/id/73/800/800",
      "https://picsum.photos/id/74/800/800",
    ],
    colors: ["Đỏ đô", "Đen", "Trắng"],
    sizes: ["Free size"],
    stock: 45,
  },
  {
    slug: "balo-da-do-thi-premium",
    name: "Balo da đô thị premium",
    price: 1490000,
    category: "tui-xach",
    description:
      "Balo da hiện đại, nhiều ngăn tiện dụng, phù hợp đi làm và công tác.",
    images: [
      "https://picsum.photos/id/75/800/800",
      "https://picsum.photos/id/76/800/800",
      "https://picsum.photos/id/77/800/800",
    ],
    colors: ["Đen", "Nâu"],
    sizes: ["Free size"],
    stock: 28,
  },
  {
    slug: "tui-clutch-du-tiec-sang-trong",
    name: "Túi clutch dự tiệc sang trọng",
    price: 920000,
    category: "tui-xach",
    description: "Túi clutch thiết kế thanh lịch, điểm nhấn kim loại tinh tế.",
    images: [
      "https://picsum.photos/id/78/800/800",
      "https://picsum.photos/id/79/800/800",
      "https://picsum.photos/id/80/800/800",
    ],
    colors: ["Đỏ đô", "Đen", "Bạc"],
    sizes: ["Free size"],
    stock: 22,
  },
  {
    slug: "tui-xach-cong-so-form-cung",
    name: "Túi xách công sở form cứng",
    price: 1180000,
    category: "tui-xach",
    description:
      "Form cứng cao cấp, giữ dáng tốt, phù hợp môi trường chuyên nghiệp.",
    images: [
      "https://picsum.photos/id/81/800/800",
      "https://picsum.photos/id/82/800/800",
      "https://picsum.photos/id/83/800/800",
    ],
    colors: ["Đen", "Kem"],
    sizes: ["Free size"],
    stock: 19,
  },
  {
    slug: "tui-bucket-day-rut-ca-tinh",
    name: "Túi bucket dây rút cá tính",
    price: 860000,
    category: "tui-xach",
    description:
      "Túi bucket năng động, chất liệu chống bám bẩn nhẹ, dễ phối đồ.",
    images: [
      "https://picsum.photos/id/84/800/800",
      "https://picsum.photos/id/85/800/800",
      "https://picsum.photos/id/86/800/800",
    ],
    colors: ["Đen", "Nâu", "Xanh rêu"],
    sizes: ["Free size"],
    stock: 34,
  },
  {
    slug: "tui-shoulder-khoa-vang",
    name: "Túi shoulder khóa vàng",
    price: 1100000,
    category: "tui-xach",
    description:
      "Túi đeo vai thanh lịch, khóa kim loại mạ vàng, phù hợp nhiều outfit.",
    images: [
      "https://picsum.photos/id/87/800/800",
      "https://picsum.photos/id/88/800/800",
      "https://picsum.photos/id/89/800/800",
    ],
    colors: ["Đen", "Đỏ đô", "Kem"],
    sizes: ["Free size"],
    stock: 25,
  },
  {
    slug: "tui-du-lich-weekend-size-m",
    name: "Túi du lịch weekend size M",
    price: 1350000,
    category: "tui-xach",
    description: "Túi du lịch gọn gàng cho chuyến đi ngắn, ngăn chứa rộng rãi.",
    images: [
      "https://picsum.photos/id/90/800/800",
      "https://picsum.photos/id/91/800/800",
      "https://picsum.photos/id/92/800/800",
    ],
    colors: ["Đen", "Xám"],
    sizes: ["Free size"],
    stock: 16,
  },
];

async function main() {
  await prisma.product.deleteMany();

  for (const p of products) {
    await prisma.product.create({
      data: {
        slug: p.slug,
        name: p.name,
        price: p.price,
        category: p.category,
        description: p.description,
        images: p.images,
        colors: p.colors,
        sizes: p.sizes,
        stock: p.stock,
      },
    });
  }

  console.log(`Đã seed ${products.length} sản phẩm.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
