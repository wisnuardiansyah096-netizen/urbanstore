import { ArrowRight } from 'lucide-react';
import { CATEGORIES, DUMMY_TEST_IDS, IMAGES } from '../data/catalog';
import { CategorySlug, Product } from '../types/store';
import { formatIDR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  products: Product[];
  activeCategory: CategorySlug;
  onSelectCategory: (category: CategorySlug, scrollTargetId?: string) => void;
  onOpenProduct: (productId: string) => void;
}

export function HomeView({
  products,
  activeCategory,
  onSelectCategory,
  onOpenProduct,
}: HomeViewProps) {
  const editTall = products.find((p) => p.featuredSlot === 'edit-tall');
  const editMid = products.find((p) => p.featuredSlot === 'edit-mid');
  const editTop = products.find((p) => p.featuredSlot === 'edit-top');
  const editBottom = products.find((p) => p.featuredSlot === 'edit-bottom');

  const dummyProducts = DUMMY_TEST_IDS.map((id) => products.find((p) => p.id === id)).filter(
    (p): p is Product => Boolean(p)
  );

  const bestsellerProducts =
    activeCategory === 'all'
      ? products.filter((p) => p.inBestsellers)
      : products.filter((p) => p.categories.includes(activeCategory));

  const activeCategoryLabel =
    activeCategory === 'all'
      ? 'Paling Dicari'
      : CATEGORIES.find((c) => c.slug === activeCategory)?.name || 'Koleksi';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="flex-1">
      {/* Centered Editorial Hero */}
      <section className="bg-surface pt-12 md:pt-16 pb-0 border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 text-center flex flex-col items-center">
          <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-secondary mb-4">
            New Drop · Curated Essentials
          </span>
          <h1 className="font-headline font-medium text-[32px] leading-[38px] md:text-[56px] md:leading-[62px] tracking-[-0.03125rem] text-on-surface text-balance max-w-2xl mb-4">
            Clean look, <span className="text-secondary">perfect fit.</span>
          </h1>
          <p className="text-[15px] leading-[24px] font-body text-on-surface-muted text-pretty max-w-xl mb-8">
            Potongan esensial tanpa ribet. Cek ukuranmu lewat Fit Check Approval, checkout sat-set.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('edit')}
            className="inline-flex items-center justify-center bg-primary text-on-primary px-12 py-4 rounded-sm uppercase transition-colors duration-120 hover:bg-secondary mb-12 cursor-pointer"
          >
            <span className="text-[12px] leading-[16px] tracking-[0.1rem] font-body whitespace-nowrap">
              Lihat Koleksi
            </span>
          </button>

          {/* Wide Studio Lookbook Banner */}
          <div className="w-full overflow-hidden border-t border-x border-border bg-surface-warm">
            <SafeImage
              src={IMAGES.heroLookbook}
              alt="Lookbook studio UrbanStore menampilkan koleksi pakaian bernuansa netral"
              className="w-full h-[240px] sm:h-[340px] md:h-[440px] object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Horizontal Circular Category Thumbnails */}
      <section id="kategori" className="bg-surface-warm border-b border-border py-12 scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 justify-items-center">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => onSelectCategory(isSelected ? 'all' : cat.slug, 'bestsellers')}
                  className="group flex flex-col items-center text-center gap-2 cursor-pointer"
                >
                  <div
                    className={`w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border bg-surface transition-all duration-120 ${
                      isSelected
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-border group-hover:border-primary'
                    }`}
                  >
                    <SafeImage
                      src={cat.image}
                      artVariant={cat.artVariant}
                      alt={cat.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <p
                      className={`text-[15px] leading-[22px] font-body transition-colors ${
                        isSelected
                          ? 'text-secondary underline underline-offset-4'
                          : 'text-on-surface group-hover:text-secondary'
                      }`}
                    >
                      {cat.name}
                    </p>
                    <p className="text-[13px] leading-[20px] font-body text-on-surface-muted">
                      {cat.countLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contrasting Test Dummy Pair (Apparel Cobalt vs Footwear Crimson) */}
      {dummyProducts.length > 0 && (
        <section id="uji-kontras" className="bg-surface border-b border-border py-10 md:py-12 scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-secondary block mb-1">
                  Uji Kontras Detail Produk
                </span>
                <h2 className="font-headline font-medium text-[22px] leading-[28px] md:text-[28px] md:leading-[34px] text-on-surface">
                  Baju Cobalt vs Sepatu Crimson
                </h2>
              </div>
              <p className="text-[13px] text-on-surface-muted max-w-md">
                Klik kedua item kontras ini bergantian untuk memverifikasi isolasi foto, ukuran, warna, dan Fit Check berdasarkan <span className="font-mono text-on-surface">id</span>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {dummyProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onOpenProduct(product.id)}
                  className="group flex flex-col sm:flex-row items-stretch text-left border border-border rounded-sm bg-surface-warm overflow-hidden hover:border-primary transition-colors cursor-pointer"
                >
                  <div className="relative w-full sm:w-44 aspect-[3/4] sm:aspect-auto sm:min-h-[210px] bg-surface shrink-0 overflow-hidden">
                    <SafeImage
                      src={product.images[0]?.url ?? ''}
                      artVariant={product.images[0]?.artVariant}
                      alt={product.images[0]?.alt ?? product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex-1 p-5 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-[10px] tracking-[0.0875rem] uppercase font-body text-secondary mb-1">
                        {product.item_type === 'footwear' ? 'Footwear' : 'Apparel'} · {product.categoryLabel}
                      </p>
                      <h3 className="font-headline font-medium text-[20px] leading-[26px] text-on-surface group-hover:text-secondary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-[13px] leading-[20px] text-on-surface-muted mt-1.5 line-clamp-2">
                        {product.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-border">
                      <span className="font-mono text-[13px] tabular-nums text-on-surface">
                        {formatIDR(product.price)}
                      </span>
                      <span className="text-[12px] font-body text-on-surface-muted">
                        {product.images.length} foto · {product.sizes.length} ukuran →
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Asymmetric Editorial Grid ("Pilihan Minggu Ini") */}
      <section id="edit" className="bg-surface py-12 md:py-16 scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface-muted block mb-1">
                Koleksi Terbaru
              </span>
              <h2 className="font-headline font-medium text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.015625rem] text-on-surface">
                Pilihan Minggu Ini
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectCategory('all', 'bestsellers')}
              className="inline-flex items-center gap-1.5 text-[13px] font-body text-on-surface hover:text-secondary transition-colors duration-120 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span>Lihat semua</span>
              <ArrowRight className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Tall Portrait Card */}
            {editTall && (
              <button
                type="button"
                onClick={() => onOpenProduct(editTall.id)}
                className="lg:col-span-5 group flex flex-col text-left cursor-pointer"
              >
                <div className="relative flex-1 min-h-[380px] lg:min-h-[480px] w-full bg-surface-warm border border-border rounded-sm overflow-hidden mb-2">
                  <SafeImage
                    src={editTall.images[0]?.url ?? ''}
                    artVariant={editTall.images[0]?.artVariant}
                    alt={editTall.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  {editTall.badge && (
                    <span className="absolute top-4 left-4 bg-primary text-on-primary px-2 py-1 text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase">
                      {editTall.badge}
                    </span>
                  )}
                </div>
                <div className="flex items-start justify-between gap-4 w-full">
                  <div>
                    <h3 className="text-[15px] leading-[22px] font-body text-on-surface group-hover:text-secondary transition-colors duration-120">
                      {editTall.name}
                    </h3>
                    <p className="text-[13px] leading-[20px] font-body text-on-surface-muted">
                      {editTall.subtitle}
                    </p>
                  </div>
                  <span className="text-[13px] leading-[18px] font-mono tabular-nums text-on-surface shrink-0">
                    {formatIDR(editTall.price)}
                  </span>
                </div>
              </button>
            )}

            {/* Middle Vertical Focal Card */}
            {editMid && (
              <button
                type="button"
                onClick={() => onOpenProduct(editMid.id)}
                className="lg:col-span-3 group flex flex-col text-left cursor-pointer"
              >
                <div className="relative flex-1 min-h-[380px] lg:min-h-[480px] w-full bg-surface-warm border border-border rounded-sm overflow-hidden mb-2">
                  <SafeImage
                    src={editMid.images[0]?.url ?? ''}
                    artVariant={editMid.images[0]?.artVariant}
                    alt={editMid.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 w-full">
                  <div>
                    <h3 className="text-[15px] leading-[22px] font-body text-on-surface group-hover:text-secondary transition-colors duration-120">
                      {editMid.name}
                    </h3>
                    <p className="text-[13px] leading-[20px] font-body text-on-surface-muted">
                      {editMid.subtitle}
                    </p>
                  </div>
                  <span className="text-[13px] leading-[18px] font-mono tabular-nums text-on-surface shrink-0">
                    {formatIDR(editMid.price)}
                  </span>
                </div>
              </button>
            )}

            {/* Right Stacked Horizontal Cards */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {[editTop, editBottom].map(
                (item) =>
                  item && (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpenProduct(item.id)}
                      className="group flex-1 flex flex-col text-left cursor-pointer"
                    >
                      <div className="relative h-[215px] w-full bg-surface-warm border border-border rounded-sm overflow-hidden mb-2">
                        <SafeImage
                          src={item.images[0]?.url ?? ''}
                          artVariant={item.images[0]?.artVariant}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="flex items-start justify-between gap-4 w-full">
                        <div>
                          <h3 className="text-[15px] leading-[22px] font-body text-on-surface group-hover:text-secondary transition-colors duration-120">
                            {item.name}
                          </h3>
                          <p className="text-[13px] leading-[20px] font-body text-on-surface-muted">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="text-[13px] leading-[18px] font-mono tabular-nums text-on-surface shrink-0">
                          {formatIDR(item.price)}
                        </span>
                      </div>
                    </button>
                  )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Warm Campaign Banner */}
      <section className="bg-surface-warm border-y border-border">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 flex flex-col items-start">
              <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-secondary mb-2">
                Kapsul Musim Ini
              </span>
              <h2 className="font-headline font-medium text-[26px] leading-[32px] md:text-[28px] md:leading-[34px] text-on-surface text-balance mb-4">
                Carry Confidence With Every Outfit
              </h2>
              <p className="text-[15px] leading-[24px] font-body text-on-surface-muted text-pretty mb-6">
                Potongan esensial yang gampang di-mix &amp; match buat daily fit kamu sepanjang musim.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('tas', 'bestsellers')}
                className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-sm uppercase transition-colors duration-120 hover:bg-secondary cursor-pointer"
              >
                <span className="text-[12px] leading-[16px] tracking-[0.1rem] font-body whitespace-nowrap">
                  Lihat Kapsul
                </span>
              </button>
            </div>
            <div className="md:col-span-6 overflow-hidden border border-border rounded-sm">
              <SafeImage
                src={IMAGES.campaignTote}
                alt="Tas kulit karamel di atas alas batu travertine"
                className="w-full h-[260px] md:h-[360px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Product Grid ("Paling Dicari") */}
      <section id="bestsellers" className="bg-surface py-12 md:py-16 scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface-muted block mb-1">
                {activeCategory === 'all' ? 'Most Loved' : 'Filter Kategori'}
              </span>
              <h2 className="font-headline font-medium text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.015625rem] text-on-surface">
                {activeCategoryLabel}
              </h2>
            </div>

            {activeCategory !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="text-[13px] font-body text-secondary underline underline-offset-4 hover:text-primary transition-colors cursor-pointer"
              >
                Tampilkan semua koleksi
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
            {bestsellerProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => onOpenProduct(product.id)}
                className="group flex flex-col text-left cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[3/4] w-full bg-surface-warm border border-border rounded-sm overflow-hidden mb-2">
                  <SafeImage
                    src={product.images[0]?.url ?? ''}
                    artVariant={product.images[0]?.artVariant}
                    alt={product.name}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      product.soldOut ? 'opacity-75' : ''
                    }`}
                  />
                  {product.badge === 'Baru' && (
                    <span className="absolute top-2 left-2 bg-primary text-on-primary px-2 py-1 text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase">
                      Baru
                    </span>
                  )}
                  {product.badge === 'Habis' && (
                    <span className="absolute top-2 left-2 bg-surface text-on-surface border border-border px-2 py-1 text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase">
                      Habis
                    </span>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 w-full">
                  <div className="min-w-0">
                    <h3
                      className={`text-[15px] leading-[22px] font-body transition-colors duration-120 truncate ${
                        product.soldOut
                          ? 'text-on-surface-muted'
                          : 'text-on-surface group-hover:text-secondary'
                      }`}
                    >
                      {product.name}
                    </h3>
                    <p className="text-[13px] leading-[20px] font-body text-on-surface-muted truncate">
                      {product.subtitle}
                    </p>
                  </div>
                  <span
                    className={`text-[13px] leading-[18px] font-mono tabular-nums shrink-0 ${
                      product.soldOut ? 'text-on-surface-muted' : 'text-on-surface'
                    }`}
                  >
                    {formatIDR(product.price)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
