interface FooterProps {
  variant?: 'warm' | 'white';
  onGoHome: () => void;
}

export function Footer({ variant = 'warm', onGoHome }: FooterProps) {
  const bgClass = variant === 'warm' ? 'bg-surface-warm' : 'bg-surface';
  return (
    <footer className={`${bgClass} border-t border-border py-8 mt-auto`}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            onGoHome();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-headline text-[18px] tracking-[0.18em] uppercase text-on-surface cursor-pointer"
        >
          URBANSTORE
        </button>
        <p className="text-[13px] leading-[20px] font-body text-on-surface-muted text-center">
          Find your fit. Own your style. — Jakarta &amp; Pengiriman Seluruh Indonesia
        </p>
      </div>
    </footer>
  );
}
