import { useEffect, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProductDetailView } from './components/ProductDetailView';
import { getProductById, INITIAL_CART_ITEMS, PRODUCTS } from './data/catalog';
import {
  CartItem,
  CategorySlug,
  FitProfile,
  PlacedOrder,
  Product,
  StoreRoute,
} from './types/store';

const STORAGE_KEYS = {
  cart: 'urbanstore_cart_v1',
  fitProfile: 'urbanstore_fit_profile_v1',
  promo: 'urbanstore_promo_v1',
  lastOrder: 'urbanstore_last_order_v1',
};

const DEFAULT_FIT_PROFILE: FitProfile = {
  heightCm: 174,
  weightKg: 65,
  preference: 'Santai / Regular',
  approvedSize: 'M',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function parseHashRoute(): StoreRoute {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash || hash === 'home') return { page: 'home' };
  if (hash === 'cart') return { page: 'cart' };
  if (hash === 'checkout') return { page: 'checkout' };
  if (hash.startsWith('confirmation')) {
    const [, orderId] = hash.split('/');
    return { page: 'confirmation', orderId };
  }
  if (hash.startsWith('product/')) {
    const productId = hash.slice('product/'.length);
    return { page: 'product', productId: productId || 'kemeja-linen-relaxed' };
  }
  return { page: 'home' };
}

function routeToHash(route: StoreRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'cart':
      return '#/cart';
    case 'checkout':
      return '#/checkout';
    case 'confirmation':
      return route.orderId ? `#/confirmation/${encodeURIComponent(route.orderId)}` : '#/confirmation';
    case 'product':
      return `#/product/${encodeURIComponent(route.productId)}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<StoreRoute>(() => parseHashRoute());
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, INITIAL_CART_ITEMS)
  );
  const [fitProfile, setFitProfile] = useState<FitProfile>(() =>
    readStorage<FitProfile>(STORAGE_KEYS.fitProfile, DEFAULT_FIT_PROFILE)
  );
  const [promoCode, setPromoCode] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.promo, null)
  );
  const [latestOrder, setLatestOrder] = useState<PlacedOrder | null>(() =>
    readStorage<PlacedOrder | null>(STORAGE_KEYS.lastOrder, null)
  );

  // Sync URL hash <-> route
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Persist state to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.fitProfile, JSON.stringify(fitProfile));
    } catch {
      // Ignore storage quota errors
    }
  }, [fitProfile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoCode));
    } catch {
      // Ignore storage quota errors
    }
  }, [promoCode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.lastOrder, JSON.stringify(latestOrder));
    } catch {
      // Ignore storage quota errors
    }
  }, [latestOrder]);

  const navigate = (nextRoute: StoreRoute, skipScroll = false) => {
    setRoute(nextRoute);
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    if (!skipScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (category: CategorySlug, scrollTargetId?: string) => {
    setActiveCategory(category);
    const shouldGoHome = route.page !== 'home';
    if (shouldGoHome) {
      navigate({ page: 'home' }, Boolean(scrollTargetId));
    }
    if (scrollTargetId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, shouldGoHome ? 120 : 20);
    }
  };

  const handleAddToCart = ({
    product,
    color,
    size,
    quantity,
    fitCheckApproved,
  }: {
    product: Product;
    color: string;
    size: string;
    quantity: number;
    fitCheckApproved: boolean;
  }) => {
    const key = `${product.id}__${color}__${size}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key
            ? {
                ...i,
                quantity: Math.min(10, i.quantity + quantity),
                fitCheckApproved: i.fitCheckApproved || fitCheckApproved,
              }
            : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          color,
          size,
          quantity,
          fitCheckApproved,
        },
      ];
    });
  };

  const handleUpdateQty = (key: string, quantity: number) => {
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity } : item)));
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleApplyPromo = (code: string): boolean => {
    if (code === 'URBAN10') {
      setPromoCode('URBAN10');
      return true;
    }
    return false;
  };

  const handlePlaceOrder = (order: PlacedOrder) => {
    setLatestOrder(order);
    setCart([]);
    setPromoCode(null);
    navigate({ page: 'confirmation', orderId: order.orderNumber });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const isCheckoutSurface = route.page === 'checkout' || route.page === 'confirmation';

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isCheckoutSurface ? 'bg-surface-warm' : 'bg-surface'
      }`}
    >
      <AnnouncementBar />
      <Header
        route={route}
        cartCount={cartCount}
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        products={PRODUCTS}
        onNavigate={(next) => navigate(next)}
        onSelectCategory={handleSelectCategory}
        onSearchChange={setSearchQuery}
      />

      {route.page === 'home' && (
        <HomeView
          products={PRODUCTS}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onOpenProduct={(productId) => navigate({ page: 'product', productId })}
        />
      )}

      {route.page === 'product' && (
        <ProductDetailView
          product={getProductById(route.productId)}
          fitProfile={fitProfile}
          onUpdateFitProfile={setFitProfile}
          onAddToCart={handleAddToCart}
          onNavigate={(next) => navigate(next)}
        />
      )}

      {route.page === 'cart' && (
        <CartView
          items={cart}
          products={PRODUCTS}
          promoCode={promoCode}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onApplyPromo={handleApplyPromo}
          onClearPromo={() => setPromoCode(null)}
          onNavigate={(next) => navigate(next)}
        />
      )}

      {(route.page === 'checkout' || route.page === 'confirmation') && (
        <CheckoutView
          items={cart}
          promoCode={promoCode}
          latestOrder={latestOrder}
          mode={route.page}
          onPlaceOrder={handlePlaceOrder}
          onNavigate={(next) => navigate(next)}
        />
      )}

      <Footer
        variant={isCheckoutSurface ? 'white' : 'warm'}
        onGoHome={() => {
          setActiveCategory('all');
          navigate({ page: 'home' });
        }}
      />
    </div>
  );
}
