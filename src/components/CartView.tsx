import { useState } from 'react';
import { ArrowLeft, BadgeCheck, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { RECOMMENDATION_IDS } from '../data/catalog';
import { CartItem, Product, StoreRoute } from '../types/store';
import { formatIDR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface CartViewProps {
  items: CartItem[];
  products: Product[];
  promoCode: string | null;
  onUpdateQty: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onApplyPromo: (code: string) => boolean;
  onClearPromo: () => void;
  onNavigate: (route: StoreRoute) => void;
}

export function CartView({
  items,
  products,
  promoCode,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onClearPromo,
  onNavigate,
}: CartViewProps) {
  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(
    promoCode ? { text: `Kode promo ${promoCode} aktif (diskon 10%).`, isError: false } : null
  );

  const totalQty = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = promoCode === 'URBAN10' ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  const recommendedProducts = RECOMMENDATION_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const handleApplyPromo = () => {
    const trimmed = promoInput.trim().toUpperCase();
    if (!trimmed) {
      onClearPromo();
      setPromoMessage(null);
      return;
    }
    const ok = onApplyPromo(trimmed);
    if (ok) {
      setPromoMessage({ text: `Kode promo ${trimmed} berhasil — hemat 10%!`, isError: false });
    } else {
      setPromoMessage({
        text: 'Kode promo tidak ditemukan. Coba gunakan URBAN10.',
        isError: true,
      });
    }
  };

  return (
    <main className="flex-1 py-8 bg-surface">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        {/* Breadcrumb & Heading */}
        <nav aria-label="Breadcrumb" className="mb-2">
          <ol className="flex items-center gap-1.5 text-[13px] font-body text-on-surface-muted">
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
            <li className="text-on-surface" aria-current="page">
              Your Bag
            </li>
          </ol>
        </nav>

        <div className="flex items-center justify-between border-b border-border pb-4 mb-8">
          <h1 className="font-headline font-medium text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.015625rem] text-on-surface">
            Your Bag
          </h1>
          <span className="text-[13px] font-body text-on-surface-muted tabular-nums">
            {totalQty} item
          </span>
        </div>

        {/* Two-Column Cart Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Cart Line Items */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {items.length === 0 ? (
              <div className="bg-surface-warm border border-border rounded-sm p-10 text-center flex flex-col items-center gap-4">
                <ShoppingBag className="w-9 h-9 text-on-surface-muted stroke-[1.25]" aria-hidden="true" />
                <div>
                  <h2 className="font-headline text-[22px] text-on-surface mb-1">
                    Your Bag masih kosong
                  </h2>
                  <p className="text-[13px] text-on-surface-muted">
                    Yuk jelajahi potongan esensial kami dan temukan fit harianmu.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="bg-primary text-on-primary px-8 py-3 rounded-sm uppercase hover:bg-secondary transition-colors cursor-pointer"
                >
                  <span className="text-[12px] tracking-[0.1rem] font-body">Jelajahi Koleksi</span>
                </button>
              </div>
            ) : (
              items.map((item) => (
                <article
                  key={item.key}
                  className="bg-surface border border-border rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'product', productId: item.productId })}
                      className="w-24 h-24 bg-surface-warm border border-border rounded-sm overflow-hidden shrink-0 cursor-pointer"
                    >
                    <SafeImage
                      src={item.image}
                      artVariant={item.artVariant}
                      alt={item.name}
                    />
                    </button>
                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'product', productId: item.productId })}
                        className="text-left text-[15px] leading-[22px] font-body text-on-surface hover:text-secondary transition-colors cursor-pointer"
                      >
                        {item.name}
                      </button>
                      <p className="text-[13px] leading-[20px] font-body text-on-surface-muted">
                        Warna: {item.color} · Ukuran: {item.size}
                      </p>
                      {item.fitCheckApproved && (
                        <span className="self-start inline-flex items-center gap-1 bg-surface-warm border border-border text-success px-2 py-0.5 rounded-sm text-[10px] leading-[14px] tracking-[0.06rem] font-body">
                          <BadgeCheck className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                          <span>Fit Check Approved</span>
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        className="self-start text-[13px] font-body text-on-surface-muted underline hover:text-error transition-colors duration-120 cursor-pointer mt-0.5"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    <div
                      role="group"
                      aria-label={`Jumlah ${item.name}`}
                      className="inline-flex items-center border border-border rounded-sm bg-surface-warm h-10"
                    >
                      <button
                        type="button"
                        aria-label="Kurangi jumlah"
                        onClick={() => onUpdateQty(item.key, Math.max(1, item.quantity - 1))}
                        className="w-9 h-full inline-flex items-center justify-center text-on-surface hover:text-secondary cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={item.quantity}
                        onChange={(e) => {
                          const v = parseInt(e.target.value, 10);
                          if (Number.isFinite(v)) onUpdateQty(item.key, Math.min(10, Math.max(1, v)));
                        }}
                        aria-label="Jumlah"
                        className="w-9 text-center bg-transparent border-0 p-0 font-mono text-[13px] tabular-nums text-on-surface focus:outline-none"
                      />
                      <button
                        type="button"
                        aria-label="Tambah jumlah"
                        onClick={() => onUpdateQty(item.key, Math.min(10, item.quantity + 1))}
                        className="w-9 h-full inline-flex items-center justify-center text-on-surface hover:text-secondary cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="font-mono text-[13px] tabular-nums text-on-surface min-w-[96px] text-right">
                      {formatIDR(item.price * item.quantity)}
                    </span>
                  </div>
                </article>
              ))
            )}

            {/* Continue Shopping Link */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="inline-flex items-center gap-1.5 text-[13px] font-body text-on-surface hover:text-secondary transition-colors duration-120 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                <span>Balik Cari Fit</span>
              </button>
            </div>
          </div>

          {/* Right Column: Warm Alabaster Order Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-4">
            <div className="bg-surface-warm border border-border rounded-sm p-6 flex flex-col gap-4">
              <h2 className="text-[12px] leading-[16px] tracking-[0.1rem] font-body uppercase text-on-surface-muted border-b border-border pb-2">
                Order Summary
              </h2>

              <div className="flex flex-col gap-2 text-[13px]">
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-muted">Subtotal</span>
                  <span className="font-mono text-[13px] tabular-nums text-on-surface">
                    {formatIDR(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-muted">Estimasi Ongkir</span>
                  <span className="font-body text-[13px] text-on-surface-muted text-right">
                    {subtotal >= 500000 ? 'Gratis (Min. Rp500rb)' : 'Dihitung saat checkout'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-muted">Diskon</span>
                  <span
                    className={`font-mono text-[13px] tabular-nums ${
                      discount > 0 ? 'text-success' : 'text-on-surface'
                    }`}
                  >
                    {discount > 0 ? `-${formatIDR(discount)}` : 'Rp0'}
                  </span>
                </div>
              </div>

              <div className="border-t border-border pt-4 flex items-center justify-between">
                <span className="text-[15px] font-body text-on-surface">Total</span>
                <span className="font-mono text-[18px] tabular-nums text-on-surface">
                  {formatIDR(total)}
                </span>
              </div>

              {/* Optional Promo Code */}
              <div className="flex flex-col gap-1.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    aria-label="Kode promo"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleApplyPromo();
                      }
                    }}
                    placeholder="Kode promo (URBAN10)"
                    className="flex-1 min-w-0 bg-surface text-on-surface border border-border rounded-sm px-3 py-2 text-[13px] font-body placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="bg-surface text-on-surface border border-border px-4 py-2 rounded-sm text-[13px] font-body hover:border-primary transition-colors duration-120 shrink-0 cursor-pointer"
                  >
                    Terapkan
                  </button>
                </div>
                {promoMessage && (
                  <p
                    className={`text-[12px] font-body ${
                      promoMessage.isError ? 'text-error' : 'text-success'
                    }`}
                  >
                    {promoMessage.text}
                  </p>
                )}
              </div>

              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => onNavigate({ page: 'checkout' })}
                className="w-full h-12 inline-flex items-center justify-center bg-primary text-on-primary rounded-sm uppercase transition-colors duration-120 hover:bg-secondary disabled:bg-neutral-90 disabled:text-on-surface-muted disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="text-[12px] leading-[16px] tracking-[0.1rem] font-body">
                  Gas Checkout
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-1.5 text-[13px] text-on-surface-muted px-1">
              <p className="flex items-center gap-2">
                <Check className="w-4 h-4 text-success shrink-0 stroke-[1.75]" aria-hidden="true" />
                <span>Tukar ukuran bebas 14 hari, no drama</span>
              </p>
              <p className="flex items-center gap-2">
                <Check className="w-4 h-4 text-success shrink-0 stroke-[1.75]" aria-hidden="true" />
                <span>Checkout aman &amp; sat-set</span>
              </p>
            </div>
          </aside>
        </div>

        {/* Recommendations Strip ("Lengkapi Fit Kamu") */}
        <section className="border-t border-border mt-12 pt-12">
          <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface-muted block mb-1">
            Complete The Look
          </span>
          <h2 className="font-headline font-medium text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.015625rem] text-on-surface mb-8">
            Lengkapi Fit Kamu
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {recommendedProducts.map((rec) => (
              <button
                key={rec.id}
                type="button"
                onClick={() => onNavigate({ page: 'product', productId: rec.id })}
                className="group flex flex-col text-left cursor-pointer"
              >
                <div className="aspect-[3/4] w-full bg-surface-warm border border-border rounded-sm overflow-hidden mb-2">
                  <SafeImage
                    src={rec.images[0]?.url ?? ''}
                    artVariant={rec.images[0]?.artVariant}
                    alt={rec.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-2 w-full">
                  <span className="text-[15px] font-body text-on-surface group-hover:text-secondary transition-colors">
                    {rec.name}
                  </span>
                  <span className="font-mono text-[13px] tabular-nums text-on-surface shrink-0">
                    {formatIDR(rec.price)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
