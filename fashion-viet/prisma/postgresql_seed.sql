-- fashion-viet PostgreSQL schema + seed data
-- Chạy file này trên PostgreSQL để tạo bảng Product và dữ liệu mẫu

CREATE TABLE IF NOT EXISTS "Product" (
  "id" TEXT PRIMARY KEY,
  "slug" TEXT NOT NULL UNIQUE,
  "name" TEXT NOT NULL,
  "price" INTEGER NOT NULL,
  "category" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "images" TEXT[] NOT NULL,
  "colors" TEXT[] NOT NULL,
  "sizes" TEXT[] NOT NULL,
  "stock" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "Product_category_idx" ON "Product" ("category");
CREATE INDEX IF NOT EXISTS "Product_price_idx" ON "Product" ("price");

INSERT INTO "Product" (
  "id", "slug", "name", "price", "category", "description", "images", "colors", "sizes", "stock"
) VALUES
('prod_001','ao-so-mi-lua-do-do-cao-cap','Áo sơ mi lụa đỏ đô cao cấp',890000,'quan-ao','Chất liệu lụa mềm mịn, form đứng dáng, phù hợp đi làm hoặc dự tiệc nhẹ.',ARRAY['https://picsum.photos/id/21/800/800','https://picsum.photos/id/22/800/800','https://picsum.photos/id/23/800/800'],ARRAY['Đỏ đô','Đen','Trắng'],ARRAY['S','M','L'],40),
('prod_002','ao-thun-oversize-unisex-basic','Áo thun oversize unisex basic',320000,'quan-ao','Áo thun cotton 2 chiều co giãn nhẹ, thoáng mát, phong cách tối giản hiện đại.',ARRAY['https://picsum.photos/id/24/800/800','https://picsum.photos/id/25/800/800','https://picsum.photos/id/26/800/800'],ARRAY['Trắng','Đen','Xám'],ARRAY['M','L','XL'],55),
('prod_003','quan-jean-slim-fit-xanh-den','Quần jean slim fit xanh đen',670000,'quan-ao','Quần jean form slim tôn dáng, chất denim dày vừa, đường may chắc chắn.',ARRAY['https://picsum.photos/id/27/800/800','https://picsum.photos/id/28/800/800','https://picsum.photos/id/29/800/800'],ARRAY['Xanh đen','Đen'],ARRAY['28','29','30','31','32'],38),
('prod_004','vay-midi-toi-gian-thanh-lich','Váy midi tối giản thanh lịch',760000,'quan-ao','Thiết kế midi nữ tính, dễ phối cùng blazer hoặc cardigan.',ARRAY['https://picsum.photos/id/30/800/800','https://picsum.photos/id/31/800/800','https://picsum.photos/id/32/800/800'],ARRAY['Đen','Kem','Đỏ đô'],ARRAY['S','M','L'],24),
('prod_005','ao-khoac-blazer-urban-premium','Áo khoác blazer urban premium',1250000,'quan-ao','Blazer cấu trúc vai nhẹ, đường cắt may sắc nét, phong cách thành thị.',ARRAY['https://picsum.photos/id/33/800/800','https://picsum.photos/id/34/800/800','https://picsum.photos/id/35/800/800'],ARRAY['Đen','Nâu','Xám'],ARRAY['M','L','XL'],18),
('prod_006','chan-vay-xep-ly-co-dien','Chân váy xếp ly cổ điển',540000,'quan-ao','Chân váy xếp ly rũ nhẹ, phù hợp công sở và dạo phố.',ARRAY['https://picsum.photos/id/36/800/800','https://picsum.photos/id/37/800/800','https://picsum.photos/id/38/800/800'],ARRAY['Đen','Be'],ARRAY['S','M','L'],27),
('prod_007','ao-len-cardigan-mong','Áo len cardigan mỏng',610000,'quan-ao','Cardigan sợi mịn, giữ ấm vừa phải, dễ layer nhiều phong cách.',ARRAY['https://picsum.photos/id/39/800/800','https://picsum.photos/id/40/800/800','https://picsum.photos/id/41/800/800'],ARRAY['Kem','Nâu','Đỏ đô'],ARRAY['M','L'],33),
('prod_008','quan-au-ong-dung-cong-so','Quần âu ống đứng công sở',720000,'quan-ao','Quần âu ống đứng lịch sự, chất liệu chống nhăn nhẹ, mặc cả ngày vẫn thoải mái.',ARRAY['https://picsum.photos/id/42/800/800','https://picsum.photos/id/43/800/800','https://picsum.photos/id/44/800/800'],ARRAY['Đen','Xám'],ARRAY['29','30','31','32','33'],31),

('prod_009','giay-sneaker-da-tron-phoi-do','Giày sneaker da trơn phối đỏ',1380000,'giay-dep','Sneaker da tổng hợp cao cấp, đế êm, phù hợp di chuyển cả ngày.',ARRAY['https://picsum.photos/id/45/800/800','https://picsum.photos/id/46/800/800','https://picsum.photos/id/47/800/800'],ARRAY['Trắng','Đen','Đỏ đô'],ARRAY['38','39','40','41','42'],42),
('prod_010','giay-loafer-da-bong-cao-cap','Giày loafer da bóng cao cấp',1590000,'giay-dep','Loafer sang trọng, form gọn chân, hợp phong cách smart-casual.',ARRAY['https://picsum.photos/id/48/800/800','https://picsum.photos/id/49/800/800','https://picsum.photos/id/50/800/800'],ARRAY['Đen','Nâu'],ARRAY['39','40','41','42','43'],20),
('prod_011','dep-sandal-day-ngang-hien-dai','Dép sandal dây ngang hiện đại',520000,'giay-dep','Thiết kế tối giản, đế chống trượt, phù hợp mùa hè năng động.',ARRAY['https://picsum.photos/id/51/800/800','https://picsum.photos/id/52/800/800','https://picsum.photos/id/53/800/800'],ARRAY['Đen','Trắng'],ARRAY['36','37','38','39'],60),
('prod_012','giay-cao-got-mui-nhon-thanh-lich','Giày cao gót mũi nhọn thanh lịch',980000,'giay-dep','Mũi nhọn tôn dáng, gót cao vừa phải, phù hợp đi tiệc hoặc công sở.',ARRAY['https://picsum.photos/id/54/800/800','https://picsum.photos/id/55/800/800','https://picsum.photos/id/56/800/800'],ARRAY['Đỏ đô','Đen','Kem'],ARRAY['35','36','37','38','39'],26),
('prod_013','giay-boots-co-ngan-ca-tinh','Giày boots cổ ngắn cá tính',1740000,'giay-dep','Boots cổ ngắn chất da lì, đế chắc chắn, phong cách mạnh mẽ.',ARRAY['https://picsum.photos/id/57/800/800','https://picsum.photos/id/58/800/800','https://picsum.photos/id/59/800/800'],ARRAY['Đen','Nâu'],ARRAY['37','38','39','40','41'],17),
('prod_014','giay-the-thao-chay-bo-light','Giày thể thao chạy bộ light',1290000,'giay-dep','Trọng lượng nhẹ, đệm đàn hồi tốt, hỗ trợ chạy bộ và luyện tập hàng ngày.',ARRAY['https://picsum.photos/id/60/800/800','https://picsum.photos/id/61/800/800','https://picsum.photos/id/62/800/800'],ARRAY['Trắng','Xám','Đen'],ARRAY['39','40','41','42','43'],48),
('prod_015','giay-bup-be-not-vuong-nu','Giày búp bê nơ vuông nữ',680000,'giay-dep','Giày búp bê mũi vuông, mềm chân, phù hợp đi làm và dạo phố.',ARRAY['https://picsum.photos/id/63/800/800','https://picsum.photos/id/64/800/800','https://picsum.photos/id/65/800/800'],ARRAY['Đen','Be','Đỏ đô'],ARRAY['35','36','37','38'],36),
('prod_016','giay-tay-oxford-lich-lam','Giày tây oxford lịch lãm',1850000,'giay-dep','Oxford da thật, đường may thủ công, phù hợp phong cách formal.',ARRAY['https://picsum.photos/id/66/800/800','https://picsum.photos/id/67/800/800','https://picsum.photos/id/68/800/800'],ARRAY['Đen','Nâu đậm'],ARRAY['39','40','41','42','43'],15),

('prod_017','tui-tote-canvas-toi-gian','Túi tote canvas tối giản',430000,'tui-xach','Túi tote form đứng, sức chứa lớn, phù hợp đi làm hoặc đi học.',ARRAY['https://picsum.photos/id/69/800/800','https://picsum.photos/id/70/800/800','https://picsum.photos/id/71/800/800'],ARRAY['Đen','Trắng','Be'],ARRAY['Free size'],80),
('prod_018','tui-deo-cheo-mini-fashion','Túi đeo chéo mini fashion',790000,'tui-xach','Thiết kế nhỏ gọn, dây đeo điều chỉnh linh hoạt, phong cách trẻ trung.',ARRAY['https://picsum.photos/id/72/800/800','https://picsum.photos/id/73/800/800','https://picsum.photos/id/74/800/800'],ARRAY['Đỏ đô','Đen','Trắng'],ARRAY['Free size'],45),
('prod_019','balo-da-do-thi-premium','Balo da đô thị premium',1490000,'tui-xach','Balo da hiện đại, nhiều ngăn tiện dụng, phù hợp đi làm và công tác.',ARRAY['https://picsum.photos/id/75/800/800','https://picsum.photos/id/76/800/800','https://picsum.photos/id/77/800/800'],ARRAY['Đen','Nâu'],ARRAY['Free size'],28),
('prod_020','tui-clutch-du-tiec-sang-trong','Túi clutch dự tiệc sang trọng',920000,'tui-xach','Túi clutch thiết kế thanh lịch, điểm nhấn kim loại tinh tế.',ARRAY['https://picsum.photos/id/78/800/800','https://picsum.photos/id/79/800/800','https://picsum.photos/id/80/800/800'],ARRAY['Đỏ đô','Đen','Bạc'],ARRAY['Free size'],22),
('prod_021','tui-xach-cong-so-form-cung','Túi xách công sở form cứng',1180000,'tui-xach','Form cứng cao cấp, giữ dáng tốt, phù hợp môi trường chuyên nghiệp.',ARRAY['https://picsum.photos/id/81/800/800','https://picsum.photos/id/82/800/800','https://picsum.photos/id/83/800/800'],ARRAY['Đen','Kem'],ARRAY['Free size'],19),
('prod_022','tui-bucket-day-rut-ca-tinh','Túi bucket dây rút cá tính',860000,'tui-xach','Túi bucket năng động, chất liệu chống bám bẩn nhẹ, dễ phối đồ.',ARRAY['https://picsum.photos/id/84/800/800','https://picsum.photos/id/85/800/800','https://picsum.photos/id/86/800/800'],ARRAY['Đen','Nâu','Xanh rêu'],ARRAY['Free size'],34),
('prod_023','tui-shoulder-khoa-vang','Túi shoulder khóa vàng',1100000,'tui-xach','Túi đeo vai thanh lịch, khóa kim loại mạ vàng, phù hợp nhiều outfit.',ARRAY['https://picsum.photos/id/87/800/800','https://picsum.photos/id/88/800/800','https://picsum.photos/id/89/800/800'],ARRAY['Đen','Đỏ đô','Kem'],ARRAY['Free size'],25),
('prod_024','tui-du-lich-weekend-size-m','Túi du lịch weekend size M',1350000,'tui-xach','Túi du lịch gọn gàng cho chuyến đi ngắn, ngăn chứa rộng rãi.',ARRAY['https://picsum.photos/id/90/800/800','https://picsum.photos/id/91/800/800','https://picsum.photos/id/92/800/800'],ARRAY['Đen','Xám'],ARRAY['Free size'],16)
ON CONFLICT ("slug") DO UPDATE SET
  "name" = EXCLUDED."name",
  "price" = EXCLUDED."price",
  "category" = EXCLUDED."category",
  "description" = EXCLUDED."description",
  "images" = EXCLUDED."images",
  "colors" = EXCLUDED."colors",
  "sizes" = EXCLUDED."sizes",
  "stock" = EXCLUDED."stock",
  "updatedAt" = CURRENT_TIMESTAMP;
