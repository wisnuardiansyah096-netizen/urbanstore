import { useState, useEffect } from 'react';
import { ArrowLeft, BadgeCheck, Check, ChevronDown, Info, Minus, Plus, X } from 'lucide-react';
import { getSimilarProducts } from '../data/catalog';
import { FitProfile, Product, StoreRoute } from '../types/store';
import { formatIDR } from '../utils/format';
import { FitCheckModal } from './FitCheckModal';
import { SafeImage } from './SafeImage';

interface ProductDetailViewProps {
  selectedProductId: string;
  selectedProduct: Product | null;
  onAddToCart: (params: {
    product: Product;
    color: string;
    size: string;
    quantity: number;
    fitCheckApproved: boolean;
  }) => void;
  onNavigate: (route: StoreRoute) => void;
}

const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL'];

export function ProductDetailView({
  selectedProductId,
  selectedProduct,
  onAddToCart,
  onNavigate,
}: ProductDetailViewProps) {
  // Strict guard: never render data from a mismatched or missing product
  const isStrictMatch = selectedProduct !== null && selectedProduct.id === selectedProductId;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(
    isStrictMatch ? selectedProduct.colors[0]?.name ?? '' : ''
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    isStrictMatch
      ? selectedProduct.defaultSize || selectedProduct.sizes[0]?.label || ''
      : ''
  );
  const [quantity, setQuantity] = useState(1);
  const [fitModalOpen, setFitModalOpen] = useState(false);
  const [fitCheckResult, setFitCheckResult] = useState<FitProfile | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Reset all PDP interaction state on every product switch or close/unmount
  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedColor(isStrictMatch ? selectedProduct.colors[0]?.name ?? '' : '');
    setSelectedSize(
      isStrictMatch
        ? selectedProduct.defaultSize || selectedProduct.sizes[0]?.label || ''
        : ''
    );
    setQuantity(1);
    setFitModalOpen(false);
    setFitCheckResult(null);
    setAddedFeedback(false);

    return () => {
      setActiveImageIndex(0);
      setSelectedColor('');
      setSelectedSize('');
      setFitModalOpen(false);
      setFitCheckResult(null);
      setAddedFeedback(false);
    };
  }, [selectedProductId, isStrictMatch, selectedProduct]);

  const handleCloseDetail = () => {
    setActiveImageIndex(0);
    setSelectedColor('');
    setSelectedSize('');
    setFitModalOpen(false);
    setFitCheckResult(null);
    setAddedFeedback(false);
    onNavigate({ page: 'home' });
  };

  // Guard state: render explicit not-found view instead of falling back to another product
  if (!isStrictMatch) {
    return (
      <main className="flex-1 py-16 bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 text-center flex flex-col items-center gap-4">
          <span className="text-[10px] tracking-[0.0875rem] uppercase text-secondary font-body">
            Detail Produk
          </span>
          <h1 className="font-headline text-[28px] md:text-[36px] text-on-surface">
            Produk tidak ditemukan
          </h1>
          <p className="text-[14px] text-on-surface-muted max-w-md">
            ID produk <span className="font-mono text-on-surface">{selectedProductId}</span> tidak
            cocok dengan katalog aktif. Tidak ada data produk lain yang ditampilkan sebagai fallback.
          </p>
          <button
            type="button"
            onClick={handleCloseDetail}
            className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-3 rounded-sm uppercase hover:bg-secondary transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            <span className="text-[12px] tracking-[0.1rem] font-body">Kembali ke Katalog</span>
          </button>
        </div>
      </main>
    );
  }

  const product = selectedProduct;
  const isApparel = product.item_type === 'apparel';
  const isFootwear = product.item_type === 'footwear';
  const canUseFitCheck = isApparel && product.supportsFitCheck && !product.soldOut;

  const isFitApproved =
    canUseFitCheck && fitCheckResult !== null && selectedSize === fitCheckResult.approvedSize;

  const sizeDirection = () => {
    if (!fitCheckResult) return '';
    const selIdx = SIZE_ORDER.indexOf(selectedSize);
    const appIdx = SIZE_ORDER.indexOf(fitCheckResult.approvedSize);
    return selIdx < appIdx ? 'agak ngepas' : 'lebih longgar';
  };

  const fitPrefWord =
    fitCheckResult?.preference === 'Oversized'
      ? 'oversized'
      : fitCheckResult?.preference === 'Pas / Slim'
        ? 'slim'
        : 'santai';

  const handleAdd = () => {
    if (product.soldOut) return;
    onAddToCart({
      product,
      color: selectedColor,
      size: selectedSize,
      quantity,
      fitCheckApproved: isFitApproved,
    });
    setAddedFeedback(true);
  };

  const safeImageIndex =
    activeImageIndex >= 0 && activeImageIndex < product.images.length ? activeImageIndex : 0;
  const activeImage = product.images[safeImageIndex];

  const typeBadgeLabel = isFootwear ? 'Footwear' : 'Apparel';
  const similarProducts = getSimilarProducts(product, 4);
  const similarHeading =
    product.breadcrumbSection === 'Jam Tangan'
      ? 'Jam Tangan Lainnya'
      : isFootwear
        ? 'Sepatu Lainnya'
        : product.breadcrumbGroup === 'Tas'
          ? 'Tas Lainnya'
          : product.breadcrumbSection === 'Celana'
            ? 'Celana Lainnya'
            : product.breadcrumbSection === 'Outerwear'
              ? 'Outerwear Lainnya'
              : 'Produk Serupa';

  return (
    <main className="flex-1 py-6 md:py-8" data-product-id={product.id} data-item-type={product.item_type}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        {/* Breadcrumb Trail + Explicit Close / Back button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-body text-on-surface-muted">
              <li>
                <button
                  type="button"
                  onClick={handleCloseDetail}
                  className="hover:text-on-surface cursor-pointer transition-colors"
                >
                  Home
                </button>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <button
                  type="button"
                  onClick={handleCloseDetail}
                  className="hover:text-on-surface cursor-pointer transition-colors"
                >
                  {product.breadcrumbGroup}
                </button>
              </li>
              <li aria-hidden="true">/</li>
              <li>{product.breadcrumbSection}</li>
              <li aria-hidden="true">/</li>
              <li className="text-on-surface" aria-current="page">
                {product.name}
              </li>
            </ol>
          </nav>

          <button
            type="button"
            onClick={handleCloseDetail}
            className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.06rem] uppercase font-body text-on-surface-muted hover:text-on-surface border border-border rounded-sm px-3 py-1.5 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
            <span>Tutup</span>
          </button>
        </div>

        {/* Two-Column Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Strict Per-Product Editorial Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-[4/5] bg-surface-warm border border-border rounded-sm overflow-hidden">
              {activeImage && (
                <SafeImage
                  key={`${product.id}-${safeImageIndex}-${activeImage.url || activeImage.artVariant}`}
                  src={activeImage.url}
                  artVariant={activeImage.artVariant}
                  alt={activeImage.alt}
                  className={`w-full h-full object-cover ${product.soldOut ? 'opacity-80' : ''}`}
                />
              )}

              {/* Explicit Item Type Badge on Media */}
              <div className="absolute top-5 left-5 flex items-center gap-2">
                <span className="bg-surface/95 text-on-surface border border-border px-2.5 py-1 text-[10px] leading-[14px] tracking-[0.0875rem] uppercase font-body">
                  {typeBadgeLabel} · {product.categoryLabel}
                </span>
                {product.soldOut && (
                  <span className="bg-primary text-on-primary px-2.5 py-1 text-[10px] leading-[14px] tracking-[0.0875rem] uppercase font-body">
                    Stok Habis
                  </span>
                )}
              </div>

              {/* Circular Size Indicator Badge */}
              {!product.soldOut && (
                <div className="absolute top-5 right-5 w-14 h-14 rounded-full bg-surface/90 border border-primary flex flex-col items-center justify-center text-center">
                  <span className="font-headline italic text-[17px] leading-none text-on-surface">
                    {selectedSize === 'One Size' ? 'OS' : selectedSize}
                  </span>
                  <span className="text-[10px] leading-none font-body text-on-surface-muted mt-1">
                    {isFootwear ? 'EU' : 'Fit'}
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Previews strictly from selectedProduct.images.map(...) */}
            <div className="grid grid-cols-4 gap-3 md:gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={`${product.id}-img-${idx}`}
                  type="button"
                  aria-label={`Lihat foto ${idx + 1}: ${img.alt}`}
                  aria-pressed={idx === safeImageIndex}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`aspect-square bg-surface-warm border rounded-sm overflow-hidden transition-colors cursor-pointer ${
                    idx === safeImageIndex ? 'border-primary' : 'border-border hover:border-primary'
                  }`}
                >
                  <SafeImage
                    src={img.url}
                    artVariant={img.artVariant}
                    alt={img.alt}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Strict Per-Product Info & Variant Selection */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
            <div className="border-b border-border pb-6">
              <div className="flex flex-wrap items-center gap-2 text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-secondary mb-1.5">
                <span>{typeBadgeLabel}</span>
                <span aria-hidden="true" className="text-on-surface-muted">
                  ·
                </span>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true" className="text-on-surface-muted">
                  ·
                </span>
                <span className="font-mono text-on-surface-muted normal-case tracking-normal">
                  {product.id}
                </span>
              </div>
              <h1 className="font-headline font-medium text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.015625rem] text-on-surface mb-2">
                {product.name}
              </h1>
              <p className="font-mono text-[18px] leading-[26px] tabular-nums text-secondary mb-4">
                {formatIDR(product.price)}
              </p>
              <p className="text-[15px] leading-[24px] font-body text-on-surface-muted text-pretty">
                {product.description}
              </p>
            </div>

            {/* Color Selector */}
            <div>
              <p className="text-[13px] font-body text-on-surface mb-2.5">
                Warna — <span className="text-on-surface-muted">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-4">
                {product.colors.map((c) => {
                  const isActive = c.name === selectedColor;
                  return (
                    <button
                      key={`${product.id}-color-${c.name}`}
                      type="button"
                      aria-label={c.name}
                      aria-pressed={isActive}
                      onClick={() => setSelectedColor(c.name)}
                      style={{ backgroundColor: c.hex }}
                      className={`w-8 h-8 rounded-full transition-all cursor-pointer ${
                        isActive
                          ? 'border-2 border-primary ring-2 ring-surface ring-inset'
                          : 'border border-border hover:border-primary'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selector (strictly per item_type & product.sizes) */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-[13px] font-body text-on-surface">
                  {isFootwear ? 'Ukuran Sepatu (EU)' : 'Ukuran'}
                </span>
                {canUseFitCheck && (
                  <button
                    type="button"
                    onClick={() => setFitModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-body text-secondary hover:text-primary transition-colors duration-120 cursor-pointer"
                  >
                    <BadgeCheck className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                    <span>Belum yakin? Cek Fit Check Approval →</span>
                  </button>
                )}
              </div>

              <div
                className={`grid gap-2 mb-4 ${
                  product.sizes.length === 1
                    ? 'grid-cols-2'
                    : product.sizes.length >= 6
                      ? 'grid-cols-4 sm:grid-cols-7'
                      : 'grid-cols-5'
                }`}
              >
                {product.sizes.map((sz) => {
                  const active = sz.label === selectedSize;
                  return (
                    <button
                      key={`${product.id}-size-${sz.label}`}
                      type="button"
                      disabled={!sz.inStock}
                      aria-pressed={active}
                      onClick={() => setSelectedSize(sz.label)}
                      className={`h-11 border rounded-sm text-[13px] font-mono transition-colors duration-120 ${
                        !sz.inStock
                          ? 'border-border bg-surface-warm text-on-surface-muted line-through cursor-not-allowed'
                          : active
                            ? 'border-primary bg-primary text-on-primary cursor-pointer'
                            : 'border-border bg-surface text-on-surface hover:border-primary cursor-pointer'
                      }`}
                    >
                      {sz.label}
                    </button>
                  );
                })}
              </div>

              {/* Footwear sizing note (never shows clothing Fit Check) */}
              {isFootwear && (
                <div className="bg-surface-warm border border-border rounded-sm px-4 py-3 flex items-start gap-2.5">
                  <Info
                    className="w-[18px] h-[18px] text-secondary mt-0.5 shrink-0 stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <p className="text-[13px] leading-[20px] font-body text-on-surface-muted">
                    Panduan ukuran sepatu menggunakan standar <span className="text-on-surface">EU true to size</span>.
                    Pilih ukuran yang biasa kamu pakai untuk sneaker/loafer harian.
                  </p>
                </div>
              )}

              {/* Inline Fit Check Approval Status Card (Apparel only, reset per product) */}
              {canUseFitCheck && (
                <div className="bg-surface-warm border border-border rounded-sm px-4 py-3 flex items-center justify-between gap-4">
                  <div className="flex items-start gap-2.5">
                    {isFitApproved ? (
                      <BadgeCheck
                        className="w-[18px] h-[18px] text-success mt-0.5 shrink-0 stroke-[1.75]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Info
                        className="w-[18px] h-[18px] text-secondary mt-0.5 shrink-0 stroke-[1.75]"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      {fitCheckResult === null ? (
                        <>
                          <p className="text-[13px] leading-[20px] font-body text-on-surface">
                            Belum menjalankan Fit Check untuk produk ini.
                          </p>
                          <p className="text-[13px] leading-[20px] font-body text-on-surface-muted">
                            Ukur tinggi, berat badan, dan preferensi fit khusus {product.name}.
                          </p>
                        </>
                      ) : isFitApproved ? (
                        <>
                          <p className="text-[13px] leading-[20px] font-body text-on-surface text-balance">
                            <span className="text-success">Fit Check Approved</span> — Size{' '}
                            {fitCheckResult.approvedSize} paling pas buat siluet {fitPrefWord} kamu.
                          </p>
                          <p className="text-[13px] leading-[20px] font-body text-on-surface-muted text-balance">
                            Profil {fitCheckResult.heightCm} cm · {fitCheckResult.weightKg} kg ·{' '}
                            {fitCheckResult.preference}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-[13px] leading-[20px] font-body text-on-surface text-balance">
                            <span className="text-secondary">Heads up:</span> Size {selectedSize}{' '}
                            bakal {sizeDirection()}. Biar jatuhnya paling clean, pilih Size{' '}
                            {fitCheckResult.approvedSize}.
                          </p>
                          <p className="text-[13px] leading-[20px] font-body text-on-surface-muted text-balance">
                            Profil {fitCheckResult.heightCm} cm · {fitCheckResult.weightKg} kg ·{' '}
                            {fitCheckResult.preference}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFitModalOpen(true)}
                    className="text-[13px] font-body text-on-surface underline hover:text-secondary shrink-0 cursor-pointer whitespace-nowrap"
                  >
                    {fitCheckResult ? 'Cek ulang' : 'Cek Fit'}
                  </button>
                </div>
              )}
            </div>

            {/* Quantity Stepper + Add to Cart CTA */}
            <div className="flex flex-col gap-4 pt-1">
              <div className="flex items-stretch gap-3 md:gap-4">
                <div
                  role="group"
                  aria-label="Jumlah produk"
                  className="inline-flex items-center border border-border rounded-sm bg-surface-warm h-12 shrink-0"
                >
                  <button
                    type="button"
                    disabled={product.soldOut}
                    aria-label="Kurangi jumlah"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-full inline-flex items-center justify-center text-on-surface hover:text-secondary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                  </button>
                  <input
                    type="number"
                    inputMode="numeric"
                    disabled={product.soldOut}
                    min={1}
                    max={10}
                    step={1}
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (Number.isFinite(val)) setQuantity(Math.min(10, Math.max(1, val)));
                    }}
                    aria-label="Jumlah"
                    className="w-10 text-center bg-transparent border-0 p-0 font-mono text-[13px] tabular-nums text-on-surface focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={product.soldOut}
                    aria-label="Tambah jumlah"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="w-10 h-full inline-flex items-center justify-center text-on-surface hover:text-secondary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={product.soldOut}
                  onClick={handleAdd}
                  className="flex-1 h-12 inline-flex items-center justify-center bg-primary text-on-primary px-4 sm:px-6 rounded-sm uppercase transition-colors duration-120 hover:bg-secondary disabled:bg-neutral-90 disabled:text-on-surface-muted disabled:cursor-not-allowed cursor-pointer"
                >
                  <span className="text-[12px] leading-[16px] tracking-[0.1rem] font-body whitespace-nowrap truncate">
                    {product.soldOut
                      ? 'Stok Habis'
                      : `Masukin ke Bag — ${formatIDR(product.price * quantity)}`}
                  </span>
                </button>
              </div>

              {addedFeedback && (
                <div className="bg-surface-warm border border-border px-4 py-3 text-[13px] text-on-surface flex items-center justify-between gap-4 rounded-sm">
                  <span>Mantap, {product.name} udah masuk ke Your Bag!</span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'cart' })}
                    className="underline text-secondary hover:text-primary shrink-0 cursor-pointer"
                  >
                    Cek Your Bag
                  </button>
                </div>
              )}

              {/* Stock & Shipping Notes */}
              <div className="flex flex-col gap-1.5 pt-1 text-[13px] text-on-surface-muted">
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-success shrink-0 stroke-[1.75]" aria-hidden="true" />
                  <span>
                    {product.soldOut
                      ? 'Sedang restock — estimasi tersedia kembali 2–3 minggu'
                      : 'Ready stock — kirim sat-set dalam 1–2 hari kerja'}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-success shrink-0 stroke-[1.75]" aria-hidden="true" />
                  <span>Salah ukuran? Tukar bebas 14 hari, no drama</span>
                </p>
              </div>
            </div>

            {/* Collapsible Accordion Sections */}
            <div className="border-t border-border divide-y divide-border mt-2">
              <details open className="py-4 group">
                <summary className="flex items-center justify-between cursor-pointer list-none text-[15px] font-body text-on-surface">
                  <span>Bahan &amp; Fit</span>
                  <ChevronDown
                    className="w-4 h-4 text-on-surface-muted transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-[13px] leading-[20px] font-body text-on-surface-muted mt-2 text-balance">
                  {product.materialAndFit}
                </p>
              </details>

              <details className="py-4 group">
                <summary className="flex items-center justify-between cursor-pointer list-none text-[15px] font-body text-on-surface">
                  <span>Cara Rawat</span>
                  <ChevronDown
                    className="w-4 h-4 text-on-surface-muted transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-[13px] leading-[20px] font-body text-on-surface-muted mt-2">
                  {product.careInstructions}
                </p>
              </details>

              <details className="py-4 group">
                <summary className="flex items-center justify-between cursor-pointer list-none text-[15px] font-body text-on-surface">
                  <span>Pengiriman &amp; Tukar Ukuran</span>
                  <ChevronDown
                    className="w-4 h-4 text-on-surface-muted transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-[13px] leading-[20px] font-body text-on-surface-muted mt-2">
                  {product.shippingNote}
                </p>
              </details>
            </div>
          </div>
        </div>
        {/* Similar Products Section (strictly matched by category/type) */}
        {similarProducts.length > 0 && (
          <section className="border-t border-border mt-12 pt-12">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-secondary block mb-1">
                  Produk Serupa · {product.breadcrumbSection}
                </span>
                <h2 className="font-headline font-medium text-[26px] leading-[32px] md:text-[32px] md:leading-[40px] text-on-surface">
                  {similarHeading}
                </h2>
              </div>
              <span className="text-[13px] font-body text-on-surface-muted shrink-0">
                {similarProducts.length} rekomendasi
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
              {similarProducts.map((sim) => (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => onNavigate({ page: 'product', productId: sim.id })}
                  className="group flex flex-col text-left cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[3/4] w-full bg-surface-warm border border-border rounded-sm overflow-hidden mb-2">
                    <SafeImage
                      src={sim.images[0]?.url ?? ''}
                      artVariant={sim.images[0]?.artVariant}
                      alt={sim.name}
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                        sim.soldOut ? 'opacity-75' : ''
                      }`}
                    />
                    {sim.badge === 'Baru' && (
                      <span className="absolute top-2 left-2 bg-primary text-on-primary px-2 py-1 text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase">
                        Baru
                      </span>
                    )}
                    {sim.badge === 'Habis' && (
                      <span className="absolute top-2 left-2 bg-surface text-on-surface border border-border px-2 py-1 text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase">
                        Habis
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 w-full">
                    <div className="min-w-0">
                      <h3 className="text-[15px] leading-[22px] font-body text-on-surface group-hover:text-secondary transition-colors truncate">
                        {sim.name}
                      </h3>
                      <p className="text-[13px] leading-[20px] font-body text-on-surface-muted truncate">
                        {sim.subtitle}
                      </p>
                    </div>
                    <span className="text-[13px] leading-[18px] font-mono tabular-nums text-on-surface shrink-0">
                      {formatIDR(sim.price)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      {canUseFitCheck && (
        <FitCheckModal
          key={product.id}
          open={fitModalOpen}
          productId={product.id}
          productName={product.name}
          initialProfile={fitCheckResult}
          sizeChart={product.sizeChart}
          onClose={() => setFitModalOpen(false)}
          onApplyResult={(checkedProductId, profile) => {
            if (checkedProductId !== product.id) return;
            setFitCheckResult(profile);
            setSelectedSize(profile.approvedSize);
          }}
        />
      )}
    </main>
  );
}
