import { useEffect, useRef, useState } from 'react';
import { BadgeCheck, X } from 'lucide-react';
import { FitPreference, FitProfile, SizeChartRow } from '../types/store';
import { STANDARD_APPAREL_SIZE_CHART } from '../data/catalog';
import { computeFitRecommendation } from '../utils/format';

interface FitCheckModalProps {
  open: boolean;
  productId: string;
  productName: string;
  initialProfile: FitProfile | null;
  sizeChart?: SizeChartRow[];
  onClose: () => void;
  onApplyResult: (productId: string, profile: FitProfile) => void;
}

const FIT_OPTIONS: FitPreference[] = ['Pas / Slim', 'Santai / Regular', 'Oversized'];

const DEFAULT_HEIGHT = 174;
const DEFAULT_WEIGHT = 65;
const DEFAULT_PREF: FitPreference = 'Santai / Regular';

export function FitCheckModal({
  open,
  productId,
  productName,
  initialProfile,
  sizeChart = STANDARD_APPAREL_SIZE_CHART,
  onClose,
  onApplyResult,
}: FitCheckModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState<'fit-check' | 'size-chart'>('fit-check');
  const [heightCm, setHeightCm] = useState<number>(initialProfile?.heightCm ?? DEFAULT_HEIGHT);
  const [weightKg, setWeightKg] = useState<number>(initialProfile?.weightKg ?? DEFAULT_WEIGHT);
  const [preference, setPreference] = useState<FitPreference>(
    initialProfile?.preference ?? DEFAULT_PREF
  );

  // Reset modal inputs whenever switching product or reopening
  useEffect(() => {
    setActiveTab('fit-check');
    setHeightCm(initialProfile?.heightCm ?? DEFAULT_HEIGHT);
    setWeightKg(initialProfile?.weightKg ?? DEFAULT_WEIGHT);
    setPreference(initialProfile?.preference ?? DEFAULT_PREF);
  }, [productId, open, initialProfile]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const result = computeFitRecommendation(heightCm, weightKg, preference);

  const handleApply = () => {
    onApplyResult(productId, {
      heightCm: Math.min(210, Math.max(140, heightCm || DEFAULT_HEIGHT)),
      weightKg: Math.min(140, Math.max(35, weightKg || DEFAULT_WEIGHT)),
      preference,
      approvedSize: result.size,
    });
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      id="fit-check-modal"
      aria-labelledby="fit-check-title"
      aria-describedby="fit-check-desc"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="bg-surface text-on-surface border border-border rounded-sm p-6 md:p-8 max-w-2xl w-[calc(100%-32px)]"
    >
      <header className="flex items-start justify-between gap-4 border-b border-border pb-4 mb-4">
        <div>
          <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-secondary block mb-1">
            Fit Check Approval · {productName}
          </span>
          <h2
            id="fit-check-title"
            className="font-headline font-medium text-[24px] md:text-[28px] leading-[34px] text-on-surface"
          >
            No more tebak-tebakan size.
          </h2>
          <p id="fit-check-desc" className="text-[13px] leading-[20px] font-body text-on-surface-muted mt-1">
            Rekomendasi khusus untuk {productName} berdasarkan size chart terverifikasi produk ini.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup dialog"
          className="inline-flex items-center justify-center w-9 h-9 text-on-surface hover:text-secondary border border-border rounded-sm shrink-0 cursor-pointer transition-colors"
        >
          <X className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
        </button>
      </header>

      {/* Modal Tabs */}
      <div role="tablist" className="flex gap-6 border-b border-border mb-6">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'fit-check'}
          onClick={() => setActiveTab('fit-check')}
          className={`pb-2 text-[13px] font-body transition-colors cursor-pointer whitespace-nowrap border-b-2 -mb-[1px] ${
            activeTab === 'fit-check'
              ? 'text-on-surface border-primary'
              : 'text-on-surface-muted border-transparent hover:text-on-surface'
          }`}
        >
          Fit Check Approval
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'size-chart'}
          onClick={() => setActiveTab('size-chart')}
          className={`pb-2 text-[13px] font-body transition-colors cursor-pointer whitespace-nowrap border-b-2 -mb-[1px] ${
            activeTab === 'size-chart'
              ? 'text-on-surface border-primary'
              : 'text-on-surface-muted border-transparent hover:text-on-surface'
          }`}
        >
          Panduan Ukuran (cm)
        </button>
      </div>

      {/* Tab Panel 1: Fit Check Approval */}
      {activeTab === 'fit-check' ? (
        <div className="flex flex-col gap-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface">
                Tinggi Badan (cm)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={140}
                max={210}
                value={heightCm}
                onChange={(e) => setHeightCm(parseInt(e.target.value, 10) || 140)}
                className="w-full bg-surface text-on-surface border border-border rounded-sm px-4 py-2.5 text-[13px] font-mono tabular-nums focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface">
                Berat Badan (kg)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={35}
                max={140}
                value={weightKg}
                onChange={(e) => setWeightKg(parseInt(e.target.value, 10) || 35)}
                className="w-full bg-surface text-on-surface border border-border rounded-sm px-4 py-2.5 text-[13px] font-mono tabular-nums focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <div>
            <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-on-surface block mb-2">
              Preferensi Fit
            </span>
            <div className="grid grid-cols-3 gap-2">
              {FIT_OPTIONS.map((opt) => {
                const active = preference === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPreference(opt)}
                    className={`h-11 border rounded-sm text-[12px] sm:text-[13px] font-body transition-colors cursor-pointer whitespace-nowrap px-2 ${
                      active
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-border bg-surface text-on-surface hover:border-primary'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Instant Approval Result Box */}
          <div className="bg-surface-warm border border-border rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <BadgeCheck className="w-5 h-5 text-success mt-0.5 shrink-0 stroke-[1.75]" aria-hidden="true" />
              <div>
                <p className="text-[15px] leading-[22px] font-body text-on-surface">
                  <span className="text-success">Fit Check Approved</span> — Size {result.size}
                </p>
                <p className="text-[13px] leading-[20px] font-body text-on-surface-muted">
                  Size {result.size} paling pas buat preferensi {preference} kamu (Dada {result.chest}{' '}
                  cm · Panjang {result.length} cm).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleApply}
              className="bg-primary text-on-primary px-6 py-2.5 rounded-sm uppercase shrink-0 hover:bg-secondary transition-colors duration-120 cursor-pointer whitespace-nowrap"
            >
              <span className="text-[12px] leading-[16px] tracking-[0.1rem] font-body">
                Pakai Size {result.size}
              </span>
            </button>
          </div>
        </div>
      ) : (
        /* Tab Panel 2: Visual Size Guide (cm) */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6">
          {/* Measurement Diagram */}
          <div className="md:col-span-5 bg-surface-warm border border-border rounded-sm p-4 flex flex-col items-center">
            <svg
              viewBox="0 0 180 180"
              className="w-40 h-40 text-on-surface"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              aria-label="Diagram cara mengukur pakaian"
            >
              <path d="M55 32 L72 24 C80 32 100 32 108 24 L125 32 L152 60 L135 78 L125 66 L125 150 L55 150 L55 66 L45 78 L28 60 Z" />
              <line x1="55" y1="84" x2="125" y2="84" stroke="#6E4E2E" strokeDasharray="3 2" />
              <text x="90" y="79" textAnchor="middle" fill="#6E4E2E" stroke="none" fontSize="10" fontFamily="Alata">
                A · Dada
              </text>
              <line x1="90" y1="28" x2="90" y2="150" stroke="#6E4E2E" strokeDasharray="3 2" />
              <text x="96" y="132" fill="#6E4E2E" stroke="none" fontSize="10" fontFamily="Alata">
                B · Panjang
              </text>
            </svg>
            <p className="text-[13px] leading-[20px] font-body text-on-surface-muted text-center mt-2">
              Ukur mendatar pakaian favoritmu dari ketiak ke ketiak (A) dan bahu ke bawah (B).
            </p>
          </div>

          {/* Size Table in cm */}
          <div className="md:col-span-7 overflow-x-auto">
            <table className="w-full text-left border-collapse border border-border">
              <thead>
                <tr className="bg-surface-warm border-b border-border">
                  <th className="py-2 px-3 text-[10px] tracking-[0.0875rem] font-body uppercase">Ukuran</th>
                  <th className="py-2 px-3 text-[10px] tracking-[0.0875rem] font-body uppercase">Dada (cm)</th>
                  <th className="py-2 px-3 text-[10px] tracking-[0.0875rem] font-body uppercase">Bahu (cm)</th>
                  <th className="py-2 px-3 text-[10px] tracking-[0.0875rem] font-body uppercase">Panjang (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-mono text-[13px] tabular-nums">
                {sizeChart.map((row) => {
                  const isRecommended = row.size === result.size;
                  return (
                    <tr key={row.size} className={isRecommended ? 'bg-surface-warm' : ''}>
                      <td
                        className={`py-2 px-3 font-body ${
                          !row.inStock ? 'text-on-surface-muted' : 'text-on-surface'
                        }`}
                      >
                        {row.size}
                        {!row.inStock ? ' (Habis)' : isRecommended ? ' · Fit kamu' : ''}
                      </td>
                      <td className={`py-2 px-3 ${!row.inStock ? 'text-on-surface-muted' : ''}`}>
                        {row.chest}
                      </td>
                      <td className={`py-2 px-3 ${!row.inStock ? 'text-on-surface-muted' : ''}`}>
                        {row.shoulder}
                      </td>
                      <td className={`py-2 px-3 ${!row.inStock ? 'text-on-surface-muted' : ''}`}>
                        {row.length}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border pt-4">
        <p className="text-[13px] leading-[20px] font-body text-on-surface-muted">
          Toleransi jahit ±1–2 cm. Mengacu pada size chart khusus {productName}.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="border border-border bg-surface text-on-surface px-6 py-2.5 rounded-sm uppercase shrink-0 hover:border-primary transition-colors cursor-pointer whitespace-nowrap"
        >
          <span className="text-[12px] leading-[16px] tracking-[0.1rem] font-body">Tutup</span>
        </button>
      </footer>
    </dialog>
  );
}
