import heroLookbookImg from '../assets/images/hero_editorial_lookbook_1797994325427.jpg';
import watchLeatherBlackImg from '../assets/images/prod_watch_leather_black_1797994325440.jpg';
import watchSteelSilverImg from '../assets/images/prod_watch_steel_silver_1797994327579.jpg';
import watchChronoCognacImg from '../assets/images/prod_watch_chrono_cognac_1797994327917.jpg';
import oliveLinenShirtImg from '../assets/images/prod_shirt_olive_linen_1797994324774.jpg';
import toteCognacLeatherImg from '../assets/images/prod_tote_cognac_leather_1797994326937.jpg';
import dummyCobaltFrontImg from '../assets/images/dummy_apparel_cobalt_front_1797993836359.jpg';
import dummyCobaltDetailImg from '../assets/images/dummy_apparel_cobalt_detail_1797993836680.jpg';
import dummyCrimsonSideImg from '../assets/images/dummy_footwear_crimson_side_1797993836760.jpg';
import dummyCrimsonTopImg from '../assets/images/dummy_footwear_crimson_top_1797993837412.jpg';

import { CartItem, CategoryItem, Product, SizeChartRow } from '../types/store';

export const IMAGES = {
  heroLookbook: heroLookbookImg,
  campaignTote: toteCognacLeatherImg,
  oliveLinenShirt: oliveLinenShirtImg,
  structuredTote: toteCognacLeatherImg,
  watchLeatherBlack: watchLeatherBlackImg,
  watchSteelSilver: watchSteelSilverImg,
  watchChronoCognac: watchChronoCognacImg,
  dummyCobaltFront: dummyCobaltFrontImg,
  dummyCobaltDetail: dummyCobaltDetailImg,
  dummyCrimsonSide: dummyCrimsonSideImg,
  dummyCrimsonTop: dummyCrimsonTopImg,
} as const;

export const STANDARD_APPAREL_SIZE_CHART: SizeChartRow[] = [
  { size: 'XS', chest: 104, shoulder: 45, length: 70, inStock: true },
  { size: 'S', chest: 108, shoulder: 47, length: 72, inStock: true },
  { size: 'M', chest: 114, shoulder: 49, length: 74, inStock: true },
  { size: 'L', chest: 120, shoulder: 51, length: 76, inStock: true },
  { size: 'XL', chest: 126, shoulder: 53, length: 78, inStock: false },
];

export const CATEGORIES: CategoryItem[] = [
  { slug: 'men', name: 'Men', countLabel: '120+ Item', image: oliveLinenShirtImg, alt: 'Kategori Men' },
  { slug: 'women', name: 'Women', countLabel: '160+ Item', image: '', artVariant: 'dress-cream', alt: 'Kategori Women' },
  { slug: 'outerwear', name: 'Outerwear', countLabel: '45+ Item', image: '', artVariant: 'coat-camel', alt: 'Kategori Outerwear' },
  { slug: 'tas', name: 'Tas', countLabel: '80+ Item', image: toteCognacLeatherImg, alt: 'Kategori Tas' },
  { slug: 'sepatu', name: 'Sepatu', countLabel: '60+ Item', image: dummyCrimsonSideImg, alt: 'Kategori Sepatu' },
  { slug: 'aksesori', name: 'Aksesori', countLabel: '95+ Item', image: watchChronoCognacImg, alt: 'Kategori Aksesori' },
];

export const PRODUCTS: Product[] = [
  // Contrasting Test Dummy 1: Cobalt Heavyweight Tee (Apparel)
  {
    id: 'dummy-cobalt-tee',
    item_type: 'apparel',
    name: 'Kaos Heavyweight Cobalt',
    subtitle: 'Katun 260gsm · Cobalt Blue',
    categoryLabel: 'Kaos & Atasan',
    breadcrumbGroup: 'Men',
    breadcrumbSection: 'Kaos',
    categories: ['men', 'women'],
    price: 279000,
    badge: 'Dummy Uji',
    description:
      'Dummy produk BAJU (apparel) berwarna Cobalt Blue untuk uji klik PDP. Siluet boxy dari katun combed heavyweight 260gsm dengan kerah rib tebal anti-melar.',
    images: [
      { url: dummyCobaltFrontImg, alt: 'Kaos Heavyweight Cobalt tampak depan' },
      { url: dummyCobaltDetailImg, alt: 'Detail kerah rib dan jahitan bahu Kaos Heavyweight Cobalt' },
    ],
    colors: [
      { name: 'Cobalt Blue', hex: '#184A8A' },
      { name: 'Deep Navy', hex: '#1A2438' },
      { name: 'Chalk White', hex: '#F4F5F7' },
    ],
    sizes: [
      { label: 'XS', inStock: true },
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: true },
    ],
    defaultSize: 'M',
    materialAndFit: '100% Cotton Heavyweight 260gsm. Potongan boxy-regular dengan kerah rib 2,5 cm.',
    careInstructions: 'Cuci terbalik dengan air dingin, jangan gunakan pemutih, setrika suhu sedang.',
    shippingNote: 'Gratis ongkir min. belanja Rp500rb. Tukar ukuran baju bebas 14 hari.',
    supportsFitCheck: true,
    sizeChart: [
      { size: 'XS', chest: 100, shoulder: 46, length: 67, inStock: true },
      { size: 'S', chest: 106, shoulder: 48, length: 69, inStock: true },
      { size: 'M', chest: 112, shoulder: 50, length: 72, inStock: true },
      { size: 'L', chest: 118, shoulder: 52, length: 74, inStock: true },
      { size: 'XL', chest: 124, shoulder: 54, length: 76, inStock: true },
    ],
  },
  // Contrasting Test Dummy 2: Crimson Low-Top Leather Sneaker (Footwear)
  {
    id: 'dummy-crimson-sneaker',
    item_type: 'footwear',
    name: 'Sneaker Kulit Crimson Low',
    subtitle: 'Kulit Full-Grain · Crimson Red',
    categoryLabel: 'Sneaker',
    breadcrumbGroup: 'Sepatu',
    breadcrumbSection: 'Sneaker',
    categories: ['sepatu', 'men', 'women'],
    price: 849000,
    badge: 'Dummy Uji',
    description:
      'Dummy produk SEPATU (footwear) berwarna Crimson Red untuk uji klik PDP. Upper kulit full-grain dengan cupsole karet off-white dijahit keliling dan insole busa responsif.',
    images: [
      { url: dummyCrimsonSideImg, alt: 'Sneaker Kulit Crimson Low tampak samping' },
      { url: dummyCrimsonTopImg, alt: 'Sneaker Kulit Crimson Low tampak atas sepasang' },
    ],
    colors: [
      { name: 'Crimson Red', hex: '#A5202E' },
      { name: 'Off-White', hex: '#EFECE6' },
      { name: 'Espresso', hex: '#4E3829' },
    ],
    sizes: [
      { label: '38', inStock: true },
      { label: '39', inStock: true },
      { label: '40', inStock: true },
      { label: '41', inStock: true },
      { label: '42', inStock: true },
      { label: '43', inStock: true },
      { label: '44', inStock: false },
    ],
    defaultSize: '41',
    materialAndFit: 'Upper 100% kulit sapi pebbled grain, lining kulit halus, outsole cupsole karet. Ukuran EU true to size.',
    careInstructions: 'Bersihkan permukaan kulit dengan kain mikrofiber lembap. Gunakan shoe tree agar bentuk tetap terjaga.',
    shippingNote: 'Termasuk gratis ongkir seluruh Indonesia dan garansi tukar ukuran sepatu 14 hari.',
    supportsFitCheck: false,
  },

  // Watch Trio (so clicking any watch recommends the other real watches!)
  {
    id: 'jam-tangan-kulit',
    item_type: 'apparel',
    name: 'Jam Tangan Kulit',
    subtitle: 'Kulit Sapi · Hitam',
    categoryLabel: 'Jam Tangan',
    breadcrumbGroup: 'Aksesori',
    breadcrumbSection: 'Jam Tangan',
    categories: ['aksesori', 'men', 'women'],
    price: 890000,
    description:
      'Dial matte berdiameter 38 mm dengan kaca safir tahan gores dan strap kulit sapi full-grain hitam yang makin lembut seiring pemakaian harian.',
    images: [{ url: watchLeatherBlackImg, alt: 'Jam Tangan Kulit Hitam tampak depan' }],
    colors: [
      { name: 'Obsidian Black', hex: '#141413' },
      { name: 'Brushed Silver', hex: '#C0C3C7' },
    ],
    sizes: [{ label: '38mm', inStock: true }],
    defaultSize: '38mm',
    materialAndFit: 'Stainless steel 316L, strap kulit sapi Italia 18 mm, water resistance 3 ATM. Unisex fit.',
    careInstructions: 'Lap kering setelah terkena air dan hindari paparan parfum langsung pada strap kulit.',
    shippingNote: 'Gratis ongkir & garansi mesin 12 bulan. Dikemas dalam kotak editorial UrbanStore.',
    supportsFitCheck: false,
    featuredSlot: 'edit-mid',
  },
  {
    id: 'jam-tangan-steel-silver',
    item_type: 'apparel',
    name: 'Jam Tangan Steel Silver',
    subtitle: 'Stainless Steel · Perak',
    categoryLabel: 'Jam Tangan',
    breadcrumbGroup: 'Aksesori',
    breadcrumbSection: 'Jam Tangan',
    categories: ['aksesori', 'men', 'women'],
    price: 1150000,
    badge: 'Baru',
    description:
      'Bracelet stainless steel brushed silver dengan dial putih mutiara dan indeks baton ramping. Cocok untuk tampilan smart-casual maupun formal.',
    images: [{ url: watchSteelSilverImg, alt: 'Jam Tangan Steel Silver tampak depan' }],
    colors: [
      { name: 'Brushed Silver', hex: '#C4C7CB' },
      { name: 'Pearl White', hex: '#F4F3EF' },
    ],
    sizes: [{ label: '40mm', inStock: true }],
    defaultSize: '40mm',
    materialAndFit: 'Stainless steel 316L solid link, kaca mineral anti-refleksi, tahan air 5 ATM.',
    careInstructions: 'Bersihkan rantai dengan kain lembut kering secara berkala untuk menjaga kilau brushed steel.',
    shippingNote: 'Gratis ongkir & garansi mesin 12 bulan. Termasuk alat penyesuai rantai.',
    supportsFitCheck: false,
    inBestsellers: true,
  },
  {
    id: 'jam-tangan-field-kognak',
    item_type: 'apparel',
    name: 'Jam Tangan Field Kognak',
    subtitle: 'Kulit Kognak · Gold',
    categoryLabel: 'Jam Tangan',
    breadcrumbGroup: 'Aksesori',
    breadcrumbSection: 'Jam Tangan',
    categories: ['aksesori', 'men', 'women'],
    price: 980000,
    description:
      'Jam tangan field bernuansa vintage dengan case brushed gold, dial champagne hangat, dan strap kulit kognak berjahit kontras.',
    images: [{ url: watchChronoCognacImg, alt: 'Jam Tangan Field Kognak tampak depan' }],
    colors: [
      { name: 'Cognac Leather', hex: '#8A522C' },
      { name: 'Brushed Gold', hex: '#C5A467' },
    ],
    sizes: [{ label: '39mm', inStock: true }],
    defaultSize: '39mm',
    materialAndFit: 'Case brass-plated brushed steel 39 mm, kaca kubah mineral, strap kulit nabati 20 mm.',
    careInstructions: 'Jauhkan strap dari air berlebih dan simpan di tempat kering saat tidak digunakan.',
    shippingNote: 'Gratis ongkir & garansi mesin 12 bulan ke seluruh Indonesia.',
    supportsFitCheck: false,
    inBestsellers: true,
  },

  // Featured Editorial Grid ("Pilihan Minggu Ini")
  {
    id: 'gaun-midi-column',
    item_type: 'apparel',
    name: 'Gaun Midi Column',
    subtitle: 'Katun Organik · Krem',
    categoryLabel: 'Koleksi Women',
    breadcrumbGroup: 'Women',
    breadcrumbSection: 'Gaun & Dress',
    categories: ['women'],
    price: 549000,
    badge: 'Baru',
    description:
      'Siluet column minimalis dengan potongan leher bersih dari katun organik berserat padat. Nyaman untuk agenda siang hingga makan malam tanpa terlihat berlebihan.',
    images: [{ url: '', artVariant: 'dress-cream', alt: 'Gaun Midi Column tampak depan' }],
    colors: [
      { name: 'Warm Cream', hex: '#F0EAE0' },
      { name: 'Espresso', hex: '#524032' },
      { name: 'Obsidian Black', hex: '#141413' },
    ],
    sizes: [
      { label: 'XS', inStock: true },
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: false },
    ],
    defaultSize: 'S',
    materialAndFit: '100% Katun Organik bersertifikat. Jatuhnya lurus dan rapi. Model tinggi 171 cm pakai size S.',
    careInstructions: 'Cuci lembut air dingin, pisahkan warna terang. Setrika suhu rendah dari bagian dalam.',
    shippingNote: 'Gratis ongkir min. belanja Rp500rb. Tukar ukuran bebas 14 hari selama tag masih aman.',
    supportsFitCheck: true,
    sizeChart: STANDARD_APPAREL_SIZE_CHART,
    featuredSlot: 'edit-tall',
  },
  {
    id: 'celana-tailored-twill',
    item_type: 'apparel',
    name: 'Celana Tailored Twill',
    subtitle: 'Katun Twill · Krem',
    categoryLabel: 'Celana',
    breadcrumbGroup: 'Men',
    breadcrumbSection: 'Celana',
    categories: ['men', 'women'],
    price: 489000,
    description:
      'Potongan pinggang menengah dengan lipit depan halus dari katun twill ringan. Rapi untuk kantor namun tetap santai saat dipadukan dengan kaos polos.',
    images: [{ url: '', artVariant: 'trouser-cream', alt: 'Celana Tailored Twill tampak depan' }],
    colors: [
      { name: 'Warm Cream', hex: '#EFEAE1' },
      { name: 'Olive Sage', hex: '#6E6E52' },
      { name: 'Obsidian Black', hex: '#141413' },
    ],
    sizes: [
      { label: 'XS', inStock: true },
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: false },
    ],
    defaultSize: 'M',
    materialAndFit: '98% Katun Twill, 2% Elastane untuk gerak leluasa. Potongan straight-relaxed.',
    careInstructions: 'Cuci mesin siklus lembut 30°C. Jangan dikeringkan dengan suhu tinggi.',
    shippingNote: 'Gratis ongkir min. belanja Rp500rb. Tukar ukuran bebas 14 hari.',
    supportsFitCheck: true,
    sizeChart: STANDARD_APPAREL_SIZE_CHART,
    featuredSlot: 'edit-top',
  },
  {
    id: 'tas-tote-terstruktur',
    item_type: 'apparel',
    name: 'Tas Tote Terstruktur',
    subtitle: 'Kulit Grain · Kognak',
    categoryLabel: 'Tas',
    breadcrumbGroup: 'Tas',
    breadcrumbSection: 'Tas Harian',
    categories: ['tas', 'women'],
    price: 790000,
    description:
      'Tote harian berstruktur rapi dengan kompartemen laptop 14 inci, kantong resleting dalam, dan handle kokoh untuk mobilitas kerja tanpa ribet.',
    images: [{ url: toteCognacLeatherImg, alt: 'Tas Tote Terstruktur kognak' }],
    colors: [
      { name: 'Cognac', hex: '#7A5230' },
      { name: 'Warm Taupe', hex: '#9E9080' },
      { name: 'Obsidian Black', hex: '#141413' },
    ],
    sizes: [{ label: 'One Size', inStock: true }],
    defaultSize: 'One Size',
    materialAndFit: 'Kulit pebbled grain premium, lining kanvas katun. Dimensi 38 × 29 × 13 cm.',
    careInstructions: 'Simpan dalam dust bag saat tidak dipakai. Gunakan leather balm setiap 3–4 bulan.',
    shippingNote: 'Termasuk gratis ongkir seluruh Indonesia dan proteksi pengiriman.',
    supportsFitCheck: false,
    featuredSlot: 'edit-bottom',
  },

  // Bestseller Grid ("Paling Dicari")
  {
    id: 'kemeja-linen-relaxed',
    item_type: 'apparel',
    name: 'Kemeja Linen Relaxed',
    subtitle: 'Linen Eropa · Olive',
    categoryLabel: 'Kemeja & Outerwear',
    breadcrumbGroup: 'Men',
    breadcrumbSection: 'Kemeja & Atasan',
    categories: ['men', 'outerwear'],
    price: 420000,
    badge: 'Baru',
    description:
      'Siluet relaxed dengan potongan bahu jatuh dari linen Eropa & katun organik yang adem. Dipakai ngampus, kerja dari kafe, sampai dinner tetap clean.',
    images: [{ url: oliveLinenShirtImg, alt: 'Tampak depan Kemeja Linen Relaxed' }],
    colors: [
      { name: 'Olive Sage', hex: '#6E4E2E' },
      { name: 'Obsidian Black', hex: '#141413' },
      { name: 'Warm Sand', hex: '#F7F4EF' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
    sizes: [
      { label: 'XS', inStock: true },
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: false },
    ],
    defaultSize: 'M',
    materialAndFit: '70% Linen Eropa, 30% Katun Organik. Jatuhnya santai tapi tetap rapi. Model tinggi 178 cm pakai size M.',
    careInstructions:
      'Cuci lembut pakai air dingin, skip pemutih. Jemur di tempat teduh dan setrika suhu sedang biar serat linennya awet.',
    shippingNote:
      'Gratis ongkir min. belanja Rp500rb. Masih ragu pas barang nyampe? Tukar ukuran gratis dalam 14 hari selama tag masih aman.',
    supportsFitCheck: true,
    sizeChart: STANDARD_APPAREL_SIZE_CHART,
    inBestsellers: true,
  },
  {
    id: 'blazer-tailored-taupe',
    item_type: 'apparel',
    name: 'Blazer Tailored Taupe',
    subtitle: 'Wool Blend · Taupe',
    categoryLabel: 'Outerwear',
    breadcrumbGroup: 'Women',
    breadcrumbSection: 'Outerwear',
    categories: ['women', 'outerwear'],
    price: 680000,
    description:
      'Blazer single-breasted dengan struktur bahu lembut dan furing satin breathable. Memberi kesan tegas namun tetap mudah di-layer setiap hari.',
    images: [{ url: '', artVariant: 'blazer-taupe', alt: 'Blazer Tailored Taupe tampak depan' }],
    colors: [
      { name: 'Warm Taupe', hex: '#8F8070' },
      { name: 'Obsidian Black', hex: '#141413' },
      { name: 'Warm Sand', hex: '#E6DED3' },
    ],
    sizes: [
      { label: 'XS', inStock: true },
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: false },
    ],
    defaultSize: 'S',
    materialAndFit: '60% Wool Blend, 40% Viscose. Fit tailored dengan ruang gerak nyaman di lengan.',
    careInstructions: 'Dry clean disarankan. Gantung menggunakan hanger bahu lebar setelah digunakan.',
    shippingNote: 'Termasuk gratis ongkir seluruh Indonesia dan tukar ukuran gratis 14 hari.',
    supportsFitCheck: true,
    sizeChart: STANDARD_APPAREL_SIZE_CHART,
    inBestsellers: true,
  },
  {
    id: 'sweter-rajut-halus',
    item_type: 'apparel',
    name: 'Sweter Rajut Halus',
    subtitle: 'Katun Rajut · Gading',
    categoryLabel: 'Knitwear',
    breadcrumbGroup: 'Women',
    breadcrumbSection: 'Kemeja & Atasan',
    categories: ['women', 'men'],
    price: 459000,
    badge: 'Baru',
    description:
      'Rajutan fine-gauge yang tidak gatal dan ringan dipakai di ruang ber-AC. Kerah crewneck rib rapat sehingga bentuknya awet setelah dicuci.',
    images: [{ url: '', artVariant: 'knit-ivory', alt: 'Sweter Rajut Halus gading' }],
    colors: [
      { name: 'Ivory', hex: '#F3EFE6' },
      { name: 'Oatmeal', hex: '#D8CFC2' },
      { name: 'Charcoal', hex: '#383633' },
    ],
    sizes: [
      { label: 'XS', inStock: true },
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: false },
    ],
    defaultSize: 'M',
    materialAndFit: '85% Katun Rajut Premium, 15% Cashmere Blend. Fit regular sedikit longgar.',
    careInstructions: 'Cuci tangan dengan air dingin, keringkan mendatar di atas handuk agar tidak melar.',
    shippingNote: 'Gratis ongkir min. belanja Rp500rb. Tukar ukuran bebas 14 hari.',
    supportsFitCheck: true,
    sizeChart: STANDARD_APPAREL_SIZE_CHART,
    inBestsellers: true,
  },
  {
    id: 'loafer-suede-klasik',
    item_type: 'footwear',
    name: 'Loafer Suede Klasik',
    subtitle: 'Suede · Sand',
    categoryLabel: 'Sepatu',
    breadcrumbGroup: 'Sepatu',
    breadcrumbSection: 'Loafer',
    categories: ['sepatu', 'men', 'women'],
    price: 590000,
    description:
      'Loafer slip-on klasik dari suede lembut dengan sol karet fleksibel dan insole empuk. Siap dipakai seharian tanpa bikin tumit pegal.',
    images: [{ url: '', artVariant: 'loafer-sand', alt: 'Loafer Suede Klasik warna Sand' }],
    colors: [
      { name: 'Sand', hex: '#C7B8A3' },
      { name: 'Espresso', hex: '#4F3C2F' },
      { name: 'Obsidian Black', hex: '#141413' },
    ],
    sizes: [
      { label: '39', inStock: true },
      { label: '40', inStock: true },
      { label: '41', inStock: true },
      { label: '42', inStock: true },
      { label: '43', inStock: false },
    ],
    defaultSize: '41',
    materialAndFit: 'Upper 100% calf suede, lining kulit lembut, outsole karet anti-slip. Ukuran EU true to size.',
    careInstructions: 'Gunakan sikat khusus suede dan semprot pelindung air sebelum pemakaian pertama.',
    shippingNote: 'Termasuk gratis ongkir seluruh Indonesia dan penukaran ukuran 14 hari.',
    supportsFitCheck: false,
    inBestsellers: true,
  },
  {
    id: 'mantel-wol-belted',
    item_type: 'apparel',
    name: 'Mantel Wol Belted',
    subtitle: 'Wol Kasmir · Camel',
    categoryLabel: 'Outerwear',
    breadcrumbGroup: 'Women',
    breadcrumbSection: 'Outerwear',
    categories: ['outerwear', 'women'],
    price: 950000,
    description:
      'Mantel panjang dengan tali pinggang lepasan dari campuran wol hangat. Siluet tegas yang langsung mengangkat gaya harian kamu.',
    images: [{ url: '', artVariant: 'coat-camel', alt: 'Mantel Wol Belted camel' }],
    colors: [
      { name: 'Camel', hex: '#B48F68' },
      { name: 'Obsidian Black', hex: '#141413' },
    ],
    sizes: [
      { label: 'XS', inStock: true },
      { label: 'S', inStock: true },
      { label: 'M', inStock: true },
      { label: 'L', inStock: true },
      { label: 'XL', inStock: false },
    ],
    defaultSize: 'M',
    materialAndFit: '80% Wol, 20% Kasmir Blend. Potongan longline relaxed, nyaman untuk layering.',
    careInstructions: 'Dry clean only. Sikat lembut permukaan wol mengikuti arah serat.',
    shippingNote: 'Termasuk gratis ongkir seluruh Indonesia & garansi tukar ukuran 14 hari.',
    supportsFitCheck: true,
    sizeChart: STANDARD_APPAREL_SIZE_CHART,
    inBestsellers: true,
  },
  {
    id: 'celana-wide-leg-lipit',
    item_type: 'apparel',
    name: 'Celana Wide-Leg Lipit',
    subtitle: 'Wool Blend · Burgundy',
    categoryLabel: 'Celana',
    breadcrumbGroup: 'Women',
    breadcrumbSection: 'Celana',
    categories: ['women'],
    price: 499000,
    badge: 'Habis',
    soldOut: true,
    description:
      'Celana high-waisted berpotongan wide-leg dengan lipit ganda yang mengalir indah. Stok sedang habis — segera restock bulan depan.',
    images: [{ url: '', artVariant: 'trouser-burgundy', alt: 'Celana Wide-Leg Lipit burgundy' }],
    colors: [
      { name: 'Burgundy', hex: '#632F35' },
      { name: 'Charcoal', hex: '#383633' },
    ],
    sizes: [
      { label: 'XS', inStock: false },
      { label: 'S', inStock: false },
      { label: 'M', inStock: false },
      { label: 'L', inStock: false },
      { label: 'XL', inStock: false },
    ],
    defaultSize: 'M',
    materialAndFit: 'Wool blend halus dengan lining penuh di bagian atas. Potongan high-rise.',
    careInstructions: 'Dry clean disarankan atau cuci tangan air dingin tanpa memeras.',
    shippingNote: 'Saat ini habis. Cek kembali koleksi kami untuk jadwal restock berikutnya.',
    supportsFitCheck: true,
    sizeChart: STANDARD_APPAREL_SIZE_CHART,
    inBestsellers: true,
  },
  {
    id: 'topi-twill-minimalis',
    item_type: 'apparel',
    name: 'Topi Twill Minimalis',
    subtitle: 'Katun Twill · Espresso',
    categoryLabel: 'Aksesori',
    breadcrumbGroup: 'Aksesori',
    breadcrumbSection: 'Topi',
    categories: ['aksesori', 'men', 'women'],
    price: 189000,
    description:
      'Dad cap berprofil rendah tanpa logo mencolok dari katun twill brushed. Dilengkapi buckle belakang metal matte yang mudah disesuaikan.',
    images: [{ url: '', artVariant: 'cap-espresso', alt: 'Topi Twill Minimalis espresso' }],
    colors: [
      { name: 'Espresso', hex: '#5A4434' },
      { name: 'Warm Sand', hex: '#E3DAD0' },
      { name: 'Obsidian Black', hex: '#141413' },
    ],
    sizes: [{ label: 'One Size', inStock: true }],
    defaultSize: 'One Size',
    materialAndFit: '100% Brushed Cotton Twill. Lingkar kepala 55–61 cm adjustable.',
    careInstructions: 'Cuci manual dengan kain lembap dan sabun lembut. Jangan masuk mesin cuci.',
    shippingNote: 'Gratis ongkir min. belanja Rp500rb. Dikirim dengan kotak pelindung bentuk.',
    supportsFitCheck: false,
    inBestsellers: true,
  },
  {
    id: 'tas-bahu-harian',
    item_type: 'apparel',
    name: 'Tas Bahu Harian',
    subtitle: 'Kulit Grain · Taupe',
    categoryLabel: 'Tas',
    breadcrumbGroup: 'Tas',
    breadcrumbSection: 'Tas Harian',
    categories: ['tas', 'women'],
    price: 650000,
    badge: 'Baru',
    description:
      'Tas bahu ringkas yang muat ponsel, dompet, kacamata, dan pouch harian. Tali bahu lengkung ergonomis agar nyaman menempel di badan.',
    images: [{ url: '', artVariant: 'bag-taupe', alt: 'Tas Bahu Harian taupe' }],
    colors: [
      { name: 'Warm Taupe', hex: '#9E9080' },
      { name: 'Cognac', hex: '#7A5230' },
      { name: 'Obsidian Black', hex: '#141413' },
    ],
    sizes: [{ label: 'One Size', inStock: true }],
    defaultSize: 'One Size',
    materialAndFit: 'Kulit pebbled grain lembut dengan hardware brass matte. Dimensi 26 × 16 × 8 cm.',
    careInstructions: 'Hindari kelembapan berlebih dan simpan di dust bag saat tidak dipakai.',
    shippingNote: 'Termasuk gratis ongkir seluruh Indonesia dan proteksi pengiriman.',
    supportsFitCheck: false,
    inBestsellers: true,
  },
];

export const DUMMY_TEST_IDS = ['dummy-cobalt-tee', 'dummy-crimson-sneaker'] as const;

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    key: 'kemeja-linen-relaxed__Olive Sage__M',
    productId: 'kemeja-linen-relaxed',
    name: 'Kemeja Linen Relaxed',
    image: oliveLinenShirtImg,
    price: 420000,
    color: 'Olive Sage',
    size: 'M',
    quantity: 1,
    fitCheckApproved: true,
  },
  {
    key: 'jam-tangan-kulit__Obsidian Black__38mm',
    productId: 'jam-tangan-kulit',
    name: 'Jam Tangan Kulit',
    image: watchLeatherBlackImg,
    price: 890000,
    color: 'Obsidian Black',
    size: '38mm',
    quantity: 1,
    fitCheckApproved: false,
  },
  {
    key: 'dummy-crimson-sneaker__Crimson Red__41',
    productId: 'dummy-crimson-sneaker',
    name: 'Sneaker Kulit Crimson Low',
    image: dummyCrimsonSideImg,
    price: 849000,
    color: 'Crimson Red',
    size: '41',
    quantity: 1,
    fitCheckApproved: false,
  },
];

export const RECOMMENDATION_IDS = [
  'jam-tangan-steel-silver',
  'jam-tangan-field-kognak',
  'tas-tote-terstruktur',
  'dummy-cobalt-tee',
];

export function getProductById(id: string): Product | null {
  return PRODUCTS.find((p) => p.id === id) ?? null;
}

export function getSimilarProducts(current: Product, limit = 4): Product[] {
  const candidates = PRODUCTS.filter((p) => p.id !== current.id);

  // Strict category-first similarity scoring (e.g. watches -> only watches!)
  const exactSectionMatches = candidates.filter(
    (p) => p.breadcrumbSection.toLowerCase() === current.breadcrumbSection.toLowerCase()
  );
  if (exactSectionMatches.length > 0 && current.breadcrumbSection === 'Jam Tangan') {
    return exactSectionMatches.slice(0, limit);
  }
  if (exactSectionMatches.length > 0 && current.breadcrumbGroup === 'Tas') {
    return exactSectionMatches.slice(0, limit);
  }

  const scored = candidates
    .map((p) => {
      let score = 0;
      if (p.breadcrumbSection.toLowerCase() === current.breadcrumbSection.toLowerCase()) score += 100;
      if (p.categoryLabel.toLowerCase() === current.categoryLabel.toLowerCase()) score += 60;
      if (p.item_type === current.item_type) score += 25;
      if (p.breadcrumbGroup === current.breadcrumbGroup) score += 20;
      const sharedCats = p.categories.filter((c) => current.categories.includes(c)).length;
      score += sharedCats * 6;
      return { product: p, score };
    })
    .filter((entry) => {
      if (current.item_type === 'footwear') return entry.product.item_type === 'footwear';
      if (current.breadcrumbGroup === 'Aksesori') {
        return entry.product.breadcrumbGroup === 'Aksesori';
      }
      return entry.score >= 30;
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.product);
}
