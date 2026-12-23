import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Lock, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CategorySlug, Product, StoreRoute } from '../types/store';
import { formatIDR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  route: StoreRoute;
  cartCount: number;
  activeCategory: CategorySlug;
  searchQuery: string;
  products: Product[];
  onNavigate: (route: StoreRoute) => void;
  onSelectCategory: (category: CategorySlug, scrollTargetId?: string) => void;
  onSearchChange: (q: string) => void;
}

export function Header({
  route,
  cartCount,
  activeCategory,
  searchQuery,
  products,
  onNavigate,
  onSelectCategory,
  onSearchChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults =
    searchQuery.trim().length > 0
      ? products.filter((p) => {
          const q = searchQuery.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q)
          );
        })
      : [];

  // Simplified Checkout / Confirmation Header matching Stitch design
  if (route.page === 'checkout' || route.page === 'confirmation') {
    return (
      <header className="sticky top-0 z-30 bg-surface border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ page: route.page === 'confirmation' ? 'home' : 'cart' })}
            className="inline-flex items-center gap-1.5 text-[13px] font-body text-on-surface hover:text-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            <span className="hidden sm:inline">
              {route.page === 'confirmation' ? 'Balik ke Toko' : 'Balik ke Your Bag'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="font-headline text-[24px] sm:text-[28px] leading-none tracking-[0.18em] uppercase text-on-surface cursor-pointer whitespace-nowrap shrink-0"
          >
            URBANSTORE
          </button>

          <div className="flex items-center gap-1.5 text-[13px] text-on-surface-muted whitespace-nowrap shrink-0">
            <Lock className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
            <span className="hidden sm:inline">Checkout Aman</span>
          </div>
        </div>
      </header>
    );
  }

  const isHome = route.page === 'home';
  const navBtnClass = (active: boolean) =>
    `text-[13px] leading-[20px] font-body pb-1 transition-colors duration-120 whitespace-nowrap shrink-0 cursor-pointer border-b ${
      active
        ? 'text-on-surface border-primary'
        : 'text-on-surface-muted border-transparent hover:text-on-surface'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-border">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Button + Desktop Nav */}
        <div className="flex items-center gap-6 shrink-0">
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setMobileMenuOpen((v) => !v);
              setMobileSearchOpen(false);
            }}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 text-on-surface cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            )}
          </button>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onNavigate({ page: 'home' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={navBtnClass(isHome && activeCategory === 'all')}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all', 'edit');
              }}
              className={navBtnClass(false)}
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('men', 'bestsellers')}
              className={navBtnClass(
                (isHome && activeCategory === 'men') ||
                  (route.page === 'product' && route.productId === 'kemeja-linen-relaxed')
              )}
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('women', 'bestsellers')}
              className={navBtnClass(isHome && activeCategory === 'women')}
            >
              Women
            </button>
          </nav>
        </div>

        {/* Center: Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            onSelectCategory('all');
            onNavigate({ page: 'home' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-headline text-[22px] sm:text-[28px] leading-none tracking-[0.18em] uppercase text-on-surface shrink-0 cursor-pointer whitespace-nowrap"
        >
          URBANSTORE
        </button>

        {/* Right: Search & Cart */}
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          <div ref={searchRef} className="hidden lg:block relative w-56">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-on-surface-muted absolute left-3.5 pointer-events-none stroke-[1.6]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Cari produk"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari fit harianmu..."
                className="w-full bg-surface text-on-surface border border-border rounded-full pl-9 pr-3 py-1.5 text-[13px] font-body placeholder:text-on-surface-muted focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-80 bg-surface border border-border rounded-sm shadow-lg z-50 overflow-hidden">
                {searchResults.length === 0 ? (
                  <p className="p-4 text-[13px] text-on-surface-muted">
                    Tidak ada produk untuk &ldquo;{searchQuery}&rdquo;.
                  </p>
                ) : (
                  <ul className="divide-y divide-border max-h-80 overflow-y-auto">
                    {searchResults.slice(0, 6).map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            onNavigate({ page: 'product', productId: item.id });
                          }}
                          className="w-full flex items-center gap-3 p-3 text-left hover:bg-surface-warm transition-colors cursor-pointer"
                        >
                          <div className="w-11 h-14 bg-surface-warm border border-border rounded-sm overflow-hidden shrink-0">
                            <SafeImage
                              src={item.images[0]?.url ?? ''}
                              artVariant={item.images[0]?.artVariant}
                              alt={item.name}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[13px] text-on-surface truncate">{item.name}</p>
                            <p className="text-[12px] text-on-surface-muted truncate">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="font-mono text-[12px] tabular-nums text-on-surface shrink-0">
                            {formatIDR(item.price)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label="Cari produk"
            onClick={() => {
              setMobileSearchOpen((v) => !v);
              setMobileMenuOpen(false);
            }}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 text-on-surface cursor-pointer"
          >
            <Search className="w-[19px] h-[19px] stroke-[1.6]" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={`Keranjang belanja, ${cartCount} item`}
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate({ page: 'cart' });
            }}
            className="relative inline-flex items-center gap-1.5 text-on-surface hover:text-secondary transition-colors duration-120 cursor-pointer py-1 px-1"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-on-primary text-[10px] leading-none font-mono tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Drawer */}
      {mobileSearchOpen && (
        <div className="lg:hidden border-t border-border bg-surface px-4 py-3">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-on-surface-muted absolute left-3 pointer-events-none stroke-[1.6]"
              aria-hidden="true"
            />
            <input
              type="search"
              autoFocus
              aria-label="Cari produk"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari fit harianmu..."
              className="w-full bg-surface text-on-surface border border-border rounded-full pl-9 pr-3 py-2 text-[13px] font-body placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
            />
          </div>
          {searchQuery.trim().length > 0 && (
            <div className="mt-2 border border-border rounded-sm bg-surface max-h-60 overflow-y-auto divide-y divide-border">
              {searchResults.length === 0 ? (
                <p className="p-3 text-[13px] text-on-surface-muted">
                  Tidak ada produk untuk &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                searchResults.slice(0, 5).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMobileSearchOpen(false);
                      onNavigate({ page: 'product', productId: item.id });
                    }}
                    className="w-full flex items-center gap-3 p-2.5 text-left hover:bg-surface-warm"
                  >
                    <div className="w-10 h-12 bg-surface-warm border border-border rounded-sm overflow-hidden shrink-0">
                      <SafeImage
                        src={item.images[0]?.url ?? ''}
                        artVariant={item.images[0]?.artVariant}
                        alt={item.name}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] text-on-surface truncate">{item.name}</p>
                      <p className="text-[11px] text-on-surface-muted truncate">{item.subtitle}</p>
                    </div>
                    <span className="font-mono text-[12px] tabular-nums shrink-0">
                      {formatIDR(item.price)}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-border bg-surface px-4 py-4 flex flex-col gap-3"
        >
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onSelectCategory('all');
              onNavigate({ page: 'home' });
            }}
            className="text-left py-1.5 text-[15px] text-on-surface border-b border-border"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onSelectCategory('all', 'edit');
            }}
            className="text-left py-1.5 text-[15px] text-on-surface border-b border-border"
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onSelectCategory('men', 'bestsellers');
            }}
            className="text-left py-1.5 text-[15px] text-on-surface border-b border-border"
          >
            Men
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onSelectCategory('women', 'bestsellers');
            }}
            className="text-left py-1.5 text-[15px] text-on-surface"
          >
            Women
          </button>
        </nav>
      )}
    </header>
  );
}
