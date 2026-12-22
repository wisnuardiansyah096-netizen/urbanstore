import { useState, useEffect } from 'react';
import { BadgeCheck, Check, ChevronDown, Info, Minus, Plus } from 'lucide-react';
import { FitProfile, Product, StoreRoute } from '../types/store';
import { formatIDR } from '../utils/format';
import { FitCheckModal } from './FitCheckModal';
import { SafeImage } from './SafeImage';

interface ProductDetailViewProps {
  product: Product;
  fitProfile: FitProfile;
  onUpdateFitProfile: (profile: FitProfile) => void;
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
  product,
  fitProfile,
  onUpdateFitProfile,
  onAddToCart,
  onNavigate,
}: ProductDetailViewProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.defaultSize);
  const [quantity, setQuantity] = useState(1);
  const [fitModalOpen, setFitModalOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Reset local selectors when switching to a different product
  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedColor(product.colors[0]?.name || '');
    setSelectedSize(product.defaultSize);
    setQuantity(1);
    setAddedFeedback(false);
  }, [product.id]);

  const approvedSize = fitProfile.approvedSize;
  const isFitApproved = product.supportsFitCheck && selectedSize === approvedSize && !product.soldOut;

  const sizeDirection = () => {
    const selIdx = SIZE_ORDER.indexOf(selectedSize);
    const appIdx = SIZE_ORDER.indexOf(approvedSize);
    if (selIdx < appIdx) return 'agak ngepas';
    return 'lebih longgar';
  };

  const fitPrefWord =
    fitProfile.preference === 'Oversized'
      ? 'oversized'
      : fitProfile.preference === 'Pas / Slim'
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

  const activeImage = product.gallery[selectedImageIdx] || product.gallery[0];

  return (
    <main className="flex-1 py-6 md:py-8">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-body text-on-surface-muted">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="hover:text-on-surface cursor-pointer transition-colors"
              >
                Home
              </button>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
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

        {/* Two-Column Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-[4/5] bg-surface-warm border border-border rounded-sm overflow-hidden">
              <SafeImage
                src={activeImage?.url || product.image}
                alt={activeImage?.alt || product.name}
                className={`w-full h-full object-cover ${product.soldOut ? 'opacity-80' : ''}`}
              />
              {/* Circular Fit / Size Indicator Badge */}
              {!product.soldOut && (
                <div className="absolute top-6 right-6 w-14 h-14 rounded-full bg-surface/90 border border-primary flex flex-col items-center justify-center text-center">
                  <span className="font-headline italic text-[17px] leading-none text-on-surface">
                    {selectedSize === 'One Size' ? 'OS' : selectedSize}
                  </span>
                  <span className="text-[10px] leading-none font-body text-on-surface-muted mt-1">
                    Fit
                  </span>
                </div>
              )}
              {product.soldOut && (
                <span className="absolute top-6 left-6 bg-surface text-on-surface border border-border px-3 py-1.5 text-[10px] tracking-[0.0875rem] uppercase font-body">
                  Stok Habis
                </span>
              )}
            </div>

            {/* 4 Thumbnail Previews */}
            <div className="grid grid-cols-4 gap-3 md:gap-4">
              {product.gallery.map((img, idx) => (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  aria-label={`Lihat foto ${idx + 1}: ${img.alt}`}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`aspect-square bg-surface-warm border rounded-sm overflow-hidden transition-colors cursor-pointer ${
                    idx === selectedImageIdx ? 'border-primary' : 'border-border hover:border-primary'
                  }`}
                >
                  <SafeImage src={img.url} alt={img.alt} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Product Info & Variant Selection */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
            <div className="border-b border-border pb-6">
              <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-secondary block mb-1">
                {product.categoryLabel}
              </span>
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
                      key={c.name}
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

            {/* Size Selector + Fit Check Approval Trigger */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-[13px] font-body text-on-surface">Ukuran</span>
                {product.supportsFitCheck && (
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
                    : product.sizes.length === 5
                      ? 'grid-cols-5'
                      : 'grid-cols-4'
                }`}
              >
                {product.sizes.map((sz) => {
                  const active = sz.label === selectedSize;
                  return (
                    <button
                      key={sz.label}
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

              {/* Inline Fit Check Approval Status Card */}
              {product.supportsFitCheck && !product.soldOut && (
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
                      {isFitApproved ? (
                        <p className="text-[13px] leading-[20px] font-body text-on-surface text-balance">
                          <span className="text-success">Fit Check Approved</span> — Size {approvedSize}{' '}
                          paling pas buat siluet {fitPrefWord} kamu.
                        </p>
                      ) : (
                        <p className="text-[13px] leading-[20px] font-body text-on-surface text-balance">
                          <span className="text-secondary">Heads up:</span> Size {selectedSize} bakal{' '}
                          {sizeDirection()}. Biar jatuhnya paling clean, pilih Size {approvedSize}.
                        </p>
                      )}
                      <p className="text-[13px] leading-[20px] font-body text-on-surface-muted text-balance">
                        Berdasarkan profil {fitProfile.heightCm} cm · {fitProfile.weightKg} kg ·{' '}
                        {fitProfile.preference}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFitModalOpen(true)}
                    className="text-[13px] font-body text-on-surface underline hover:text-secondary shrink-0 cursor-pointer whitespace-nowrap"
                  >
                    Cek ulang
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
                  <span>Mantap, udah masuk ke Your Bag!</span>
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
      </div>

      {product.supportsFitCheck && (
        <FitCheckModal
          open={fitModalOpen}
          fitProfile={fitProfile}
          sizeChart={product.sizeChart}
          onClose={() => setFitModalOpen(false)}
          onApplyProfile={(profile) => {
            onUpdateFitProfile(profile);
            setSelectedSize(profile.approvedSize);
          }}
        />
      )}
    </main>
  );
}
