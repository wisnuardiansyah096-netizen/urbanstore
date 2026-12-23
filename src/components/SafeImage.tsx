import { useState } from 'react';
import { Shirt } from 'lucide-react';
import { ArtVariant, EditorialArtCard } from './EditorialArtCard';

interface SafeImageProps {
  src: string;
  alt: string;
  artVariant?: ArtVariant;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  artVariant,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'eager',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if ((!src || hasError) && artVariant) {
    return <EditorialArtCard variant={artVariant} alt={alt} className={className} />;
  }

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-warm via-neutral-95 to-neutral-90 text-on-surface-muted p-4 text-center"
      >
        <Shirt className="w-7 h-7 stroke-[1.25] opacity-60" aria-hidden="true" />
        <span className="text-[11px] font-body leading-snug max-w-[140px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
