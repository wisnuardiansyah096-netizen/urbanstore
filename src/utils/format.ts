import { FitPreference } from '../types/store';

export function formatIDR(num: number): string {
  return 'Rp' + Math.round(num).toLocaleString('id-ID');
}

export function computeFitRecommendation(
  heightCm: number,
  weightKg: number,
  preference: FitPreference
): { size: 'XS' | 'S' | 'M' | 'L'; chest: number; length: number } {
  const h = Number.isFinite(heightCm) ? Math.min(210, Math.max(140, heightCm)) : 174;
  const w = Number.isFinite(weightKg) ? Math.min(140, Math.max(35, weightKg)) : 65;

  let score = (h - 155) * 0.4 + (w - 48) * 0.6;
  if (preference === 'Pas / Slim') score -= 4;
  if (preference === 'Oversized') score += 6;

  let size: 'XS' | 'S' | 'M' | 'L' = 'L';
  if (score < 8) size = 'XS';
  else if (score < 16) size = 'S';
  else if (score < 26) size = 'M';

  const specs: Record<'XS' | 'S' | 'M' | 'L', { chest: number; length: number }> = {
    XS: { chest: 104, length: 70 },
    S: { chest: 108, length: 72 },
    M: { chest: 114, length: 74 },
    L: { chest: 120, length: 76 },
  };

  return { size, ...specs[size] };
}

export function generateOrderNumber(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `#URB-2026-${suffix}`;
}
