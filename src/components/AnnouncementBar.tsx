export function AnnouncementBar() {
  return (
    <div className="bg-announcement text-on-announcement border-b border-border">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-2 flex items-center justify-between gap-4">
        <p className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase text-center md:text-left w-full md:w-auto">
          Gratis Ongkir Min. Rp 500rb — Salah Ukuran? Tukar Bebas 14 Hari, No Drama.
        </p>
        <div className="hidden md:flex items-center gap-6 shrink-0">
          <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase whitespace-nowrap">
            Bahasa Indonesia
          </span>
          <span className="text-[10px] leading-[14px] tracking-[0.0875rem] font-body uppercase whitespace-nowrap">
            IDR (Rp)
          </span>
        </div>
      </div>
    </div>
  );
}
