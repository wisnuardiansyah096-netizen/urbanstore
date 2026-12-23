import { useState, useRef, FormEvent } from 'react';
import { CartItem, CheckoutFormState, PlacedOrder, StoreRoute } from '../types/store';
import { formatIDR, generateOrderNumber } from '../utils/format';
import { SafeImage } from './SafeImage';

interface CheckoutViewProps {
  items: CartItem[];
  promoCode: string | null;
  latestOrder: PlacedOrder | null;
  mode: 'checkout' | 'confirmation';
  onPlaceOrder: (order: PlacedOrder) => void;
  onNavigate: (route: StoreRoute) => void;
}

const DEFAULT_FORM: CheckoutFormState = {
  fullName: 'Nadya Kusuma',
  email: 'nadya.kusuma@mail.id',
  phone: '0812-8890-4412',
  address: 'Jl. Kemang Raya No. 42, Mampang Prapatan',
  city: 'Jakarta Selatan',
  province: 'DKI Jakarta',
  postalCode: '12730',
  shippingMethod: 'regular',
  paymentMethod: 'Transfer Bank / Virtual Account',
};

const PAYMENT_OPTIONS = [
  {
    value: 'Transfer Bank / Virtual Account',
    label: 'Transfer Bank / Virtual Account (BCA, Mandiri, BNI)',
  },
  {
    value: 'QRIS',
    label: 'QRIS (Semua Aplikasi Pembayaran)',
  },
  {
    value: 'E-Wallet',
    label: 'E-Wallet (GoPay, OVO, ShopeePay)',
  },
];

export function CheckoutView({
  items,
  promoCode,
  latestOrder,
  mode,
  onPlaceOrder,
  onNavigate,
}: CheckoutViewProps) {
  const [form, setForm] = useState<CheckoutFormState>(DEFAULT_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedOrderNo, setCopiedOrderNo] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = promoCode === 'URBAN10' ? Math.round(subtotal * 0.1) : 0;
  const shippingFee = form.shippingMethod === 'express' ? 25000 : 0;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee);

  const handleSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (formRef.current && !formRef.current.reportValidity()) {
      setFormError('Lengkapi seluruh informasi kontak dan alamat pengiriman terlebih dahulu.');
      return;
    }
    if (items.length === 0) {
      setFormError('Keranjang kamu kosong. Tambahkan produk terlebih dahulu.');
      return;
    }
    setFormError(null);
    const order: PlacedOrder = {
      orderNumber: generateOrderNumber(),
      createdAt: new Date().toISOString(),
      customer: { ...form },
      items: items.map((item) => ({ ...item })),
      subtotal,
      discount,
      promoCode,
      shippingFee,
      total: grandTotal,
    };
    onPlaceOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dedicated Confirmation preview when order is placed
  const displayOrder: PlacedOrder | null =
    mode === 'confirmation'
      ? latestOrder
      : null;

  if (mode === 'confirmation' && displayOrder) {
    return (
      <main className="flex-1 py-12 bg-surface-warm">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="max-w-2xl mx-auto bg-surface border border-border rounded-sm p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-secondary block mb-1">
                  Konfirmasi Pesanan
                </span>
                <h1 className="font-headline font-medium text-[26px] md:text-[28px] leading-[34px] text-on-surface">
                  Order masuk! Fit barumu lagi kami siapin.
                </h1>
              </div>
              <span className="self-start sm:self-center bg-announcement text-on-announcement border border-border px-4 py-1 text-[10px] tracking-[0.0875rem] font-body uppercase whitespace-nowrap shrink-0">
                Menunggu Pembayaran
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-warm border border-border rounded-sm p-4 text-[13px]">
              <div>
                <span className="text-on-surface-muted block">Nomor Referensi</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[13px] text-on-surface">
                    {displayOrder.orderNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(displayOrder.orderNumber);
                      setCopiedOrderNo(true);
                      setTimeout(() => setCopiedOrderNo(false), 2000);
                    }}
                    className="text-[11px] text-secondary underline cursor-pointer"
                  >
                    {copiedOrderNo ? 'Tersalin' : 'Salin'}
                  </button>
                </div>
              </div>
              <div>
                <span className="text-on-surface-muted block">Metode Pembayaran</span>
                <span className="text-on-surface">{displayOrder.customer.paymentMethod}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-on-surface-muted block">Dikirim ke</span>
                <span className="text-on-surface">
                  {displayOrder.customer.fullName} · {displayOrder.customer.address},{' '}
                  {displayOrder.customer.city} {displayOrder.customer.postalCode}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-[13px] border-b border-border pb-4">
              {displayOrder.items.map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-4">
                  <span>
                    {item.quantity}× {item.name} ({item.color} · {item.size}
                    {item.fitCheckApproved ? ' · Fit Check Approved' : ''})
                  </span>
                  <span className="font-mono tabular-nums shrink-0">
                    {formatIDR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
              {displayOrder.discount > 0 && (
                <div className="flex items-center justify-between text-success">
                  <span>Diskon Promo ({displayOrder.promoCode})</span>
                  <span className="font-mono tabular-nums">
                    -{formatIDR(displayOrder.discount)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between text-on-surface-muted">
                <span>
                  Ongkir (
                  {displayOrder.customer.shippingMethod === 'express' ? 'Ekspres' : 'Reguler'})
                </span>
                <span className="font-mono tabular-nums">
                  {displayOrder.shippingFee === 0 ? 'Gratis' : formatIDR(displayOrder.shippingFee)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-[15px] text-on-surface">Total Pembayaran</span>
                <span className="font-mono text-[18px] tabular-nums text-on-surface">
                  {formatIDR(displayOrder.total)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-[13px] text-on-surface-muted">
                Instruksi pembayaran udah meluncur ke{' '}
                <span className="text-on-surface">{displayOrder.customer.email}</span>.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-sm uppercase transition-colors duration-120 hover:bg-secondary shrink-0 cursor-pointer"
              >
                <span className="text-[12px] leading-[16px] tracking-[0.1rem] font-body whitespace-nowrap">
                  Balik ke Toko
                </span>
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 py-8 bg-surface-warm">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        {/* Breadcrumb & Heading */}
        <nav aria-label="Breadcrumb" className="mb-2">
          <ol className="flex items-center gap-1.5 text-[13px] font-body text-on-surface-muted">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="hover:text-on-surface cursor-pointer"
              >
                Home
              </button>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'cart' })}
                className="hover:text-on-surface cursor-pointer"
              >
                Your Bag
              </button>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-on-surface" aria-current="page">
              Checkout
            </li>
          </ol>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4 mb-8">
          <h1 className="font-headline font-medium text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.015625rem] text-on-surface">
            Checkout
          </h1>

          {/* 3-Step Indicator */}
          <ol aria-label="Langkah checkout" className="flex flex-wrap items-center gap-4 text-[13px]">
            <li className="inline-flex items-center gap-1.5 text-on-surface">
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-mono text-[11px]">
                1
              </span>
              <span>Kontak</span>
            </li>
            <li aria-hidden="true" className="text-on-surface-muted">
              —
            </li>
            <li className="inline-flex items-center gap-1.5 text-on-surface">
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-mono text-[11px]">
                2
              </span>
              <span>Pengiriman</span>
            </li>
            <li aria-hidden="true" className="text-on-surface-muted">
              —
            </li>
            <li className="inline-flex items-center gap-1.5 text-on-surface">
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-mono text-[11px]">
                3
              </span>
              <span>Pembayaran &amp; Konfirmasi</span>
            </li>
          </ol>
        </div>

        {/* Checkout Form View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 3-Step Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            {/* Step 1: Kontak */}
            <section className="border-b border-border pb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-mono text-[11px]">
                  1
                </span>
                <h2 className="font-headline font-medium text-[24px] md:text-[28px] leading-[34px] text-on-surface">
                  Kontak
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="sm:col-span-2 flex flex-col gap-1.5">
                  <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface">
                    Nama Lengkap
                  </span>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    className="w-full bg-surface text-on-surface border border-border rounded-sm px-4 py-2.5 text-[13px] font-body focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full bg-surface text-on-surface border border-border rounded-sm px-4 py-2.5 text-[13px] font-body focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface">
                    No. HP
                  </span>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full bg-surface text-on-surface border border-border rounded-sm px-4 py-2.5 text-[13px] font-body focus:border-primary focus:outline-none"
                  />
                </label>
              </div>
            </section>

            {/* Step 2: Pengiriman */}
            <section className="border-b border-border pb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-mono text-[11px]">
                  2
                </span>
                <h2 className="font-headline font-medium text-[24px] md:text-[28px] leading-[34px] text-on-surface">
                  Pengiriman
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <label className="sm:col-span-3 flex flex-col gap-1.5">
                  <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface">
                    Alamat Lengkap
                  </span>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                    className="w-full bg-surface text-on-surface border border-border rounded-sm px-4 py-2.5 text-[13px] font-body focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface">
                    Kota / Kabupaten
                  </span>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    className="w-full bg-surface text-on-surface border border-border rounded-sm px-4 py-2.5 text-[13px] font-body focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface">
                    Provinsi
                  </span>
                  <input
                    type="text"
                    required
                    value={form.province}
                    onChange={(e) => setForm((f) => ({ ...f, province: e.target.value }))}
                    className="w-full bg-surface text-on-surface border border-border rounded-sm px-4 py-2.5 text-[13px] font-body focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface">
                    Kode Pos
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={form.postalCode}
                    onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
                    className="w-full bg-surface text-on-surface border border-border rounded-sm px-4 py-2.5 text-[13px] font-mono tabular-nums focus:border-primary focus:outline-none"
                  />
                </label>
              </div>

              <p className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface mb-2">
                Metode Pengiriman
              </p>
              <div className="flex flex-col gap-2">
                <label
                  className={`flex items-center justify-between gap-4 bg-surface border rounded-sm p-4 cursor-pointer transition-colors ${
                    form.shippingMethod === 'regular'
                      ? 'border-primary'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="shipping"
                      checked={form.shippingMethod === 'regular'}
                      onChange={() => setForm((f) => ({ ...f, shippingMethod: 'regular' }))}
                      className="accent-primary"
                    />
                    <span className="text-[13px] font-body text-on-surface">
                      Reguler (JNE / SiCepat) — 2–4 hari kerja
                    </span>
                  </span>
                  <span className="font-mono text-[13px] text-on-surface shrink-0">Gratis</span>
                </label>

                <label
                  className={`flex items-center justify-between gap-4 bg-surface border rounded-sm p-4 cursor-pointer transition-colors ${
                    form.shippingMethod === 'express'
                      ? 'border-primary'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="shipping"
                      checked={form.shippingMethod === 'express'}
                      onChange={() => setForm((f) => ({ ...f, shippingMethod: 'express' }))}
                      className="accent-primary"
                    />
                    <span className="text-[13px] font-body text-on-surface">
                      Ekspres (Same-Day / Next-Day) — 1–2 hari kerja
                    </span>
                  </span>
                  <span className="font-mono text-[13px] tabular-nums text-on-surface shrink-0">
                    Rp25.000
                  </span>
                </label>
              </div>
            </section>

            {/* Step 3: Pembayaran */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-mono text-[11px]">
                  3
                </span>
                <h2 className="font-headline font-medium text-[24px] md:text-[28px] leading-[34px] text-on-surface">
                  Pembayaran
                </h2>
              </div>

              <div className="flex flex-col gap-2">
                {PAYMENT_OPTIONS.map((opt) => {
                  const selected = form.paymentMethod === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`flex items-center justify-between bg-surface border rounded-sm p-4 cursor-pointer transition-colors ${
                        selected ? 'border-primary' : 'border-border hover:border-primary'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="payment"
                          checked={selected}
                          onChange={() => setForm((f) => ({ ...f, paymentMethod: opt.value }))}
                          className="accent-primary"
                        />
                        <span className="text-[13px] font-body text-on-surface">{opt.label}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            {formError && (
              <p role="alert" className="text-[13px] text-error bg-announcement border border-border rounded-sm px-4 py-3">
                {formError}
              </p>
            )}
          </form>

          {/* Right Column: Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-surface border border-border rounded-sm p-6 flex flex-col gap-4">
              <h2 className="text-[12px] leading-[16px] tracking-[0.1rem] font-body uppercase text-on-surface-muted border-b border-border pb-2">
                Ringkasan Pesanan
              </h2>

              <div className="flex flex-col gap-4 border-b border-border pb-4">
                {items.map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-12 h-14 overflow-hidden border border-border rounded-sm bg-surface-warm shrink-0">
                        <SafeImage
                          src={item.image}
                          artVariant={item.artVariant}
                          alt={item.name}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-body text-on-surface truncate">{item.name}</p>
                        <p className="text-[13px] text-on-surface-muted truncate">
                          Qty {item.quantity} · {item.color} · {item.size}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[13px] tabular-nums text-on-surface shrink-0">
                      {formatIDR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2 text-[13px]">
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-muted">Subtotal</span>
                  <span className="font-mono text-[13px] tabular-nums">{formatIDR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-success">
                    <span>Diskon ({promoCode})</span>
                    <span className="font-mono text-[13px] tabular-nums">
                      -{formatIDR(discount)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-muted">Ongkir</span>
                  <span className="font-mono text-[13px] tabular-nums">
                    {shippingFee === 0 ? 'Gratis' : formatIDR(shippingFee)}
                  </span>
                </div>
              </div>

              <div className="border-t border-border pt-4 flex items-center justify-between">
                <span className="text-[15px] font-body text-on-surface">Total</span>
                <span className="font-mono text-[18px] tabular-nums text-on-surface">
                  {formatIDR(grandTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleSubmit()}
                className="w-full h-12 inline-flex items-center justify-center bg-primary text-on-primary rounded-sm uppercase transition-colors duration-120 hover:bg-secondary cursor-pointer"
              >
                <span className="text-[12px] leading-[16px] tracking-[0.1rem] font-body whitespace-nowrap">
                  Buat Pesanan — {formatIDR(grandTotal)}
                </span>
              </button>
            </div>
          </aside>
        </div>

        {/* Order Confirmation State Preview (if an order was placed previously) */}
        {latestOrder && (
          <section id="confirmation-view" className="mt-12 pt-12 border-t border-border">
            <div className="max-w-2xl mx-auto bg-surface border border-border rounded-sm p-6 md:p-8 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-secondary block mb-1">
                    Pesanan Terakhir
                  </span>
                  <h2 className="font-headline font-medium text-[24px] md:text-[28px] leading-[34px] text-on-surface">
                    Order masuk! Fit barumu lagi kami siapin.
                  </h2>
                </div>
                <span className="self-start sm:self-center bg-announcement text-on-announcement border border-border px-4 py-1 text-[10px] tracking-[0.0875rem] font-body uppercase whitespace-nowrap">
                  Menunggu Pembayaran
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="font-mono text-on-surface">{latestOrder.orderNumber}</span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'confirmation', orderId: latestOrder.orderNumber })}
                  className="text-secondary underline hover:text-primary cursor-pointer"
                >
                  Lihat detail konfirmasi
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
