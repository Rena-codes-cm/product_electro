import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../data/products';
import type { CartItem, ThemeMode, ToastMessage } from '../types';
import { calculateShipping, resolveCartItems } from '../utils/format';

const CART_STORAGE_KEY = 'easy-gadgets-cart';
const WISHLIST_STORAGE_KEY = 'easy-gadgets-wishlist';
const THEME_STORAGE_KEY = 'easy-gadgets-theme';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  theme: ThemeMode;
  toast: ToastMessage | null;
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  cartShipping: number;
  cartTotal: number;
  addToCart: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggleTheme: () => void;
  showToast: (text: string, actionLabel?: string, actionTo?: string) => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const loaded = loadJson<CartItem[]>(CART_STORAGE_KEY, []);
    return Array.isArray(loaded)
      ? loaded.filter(
          (item) =>
            item &&
            typeof item.productId === 'string' &&
            typeof item.quantity === 'number' &&
            item.quantity > 0 &&
            PRODUCTS.some((p) => p.id === item.productId),
        )
      : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const loaded = loadJson<string[]>(WISHLIST_STORAGE_KEY, []);
    return Array.isArray(loaded)
      ? loaded.filter((id) => typeof id === 'string' && PRODUCTS.some((p) => p.id === id))
      : [];
  });

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const showToast = useCallback(
    (text: string, actionLabel?: string, actionTo?: string) => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), text, actionLabel, actionTo });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 3600);
    },
    [],
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1) => {
      const product = PRODUCTS.find((item) => item.id === productId);
      if (!product) return;

      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
              : item,
          );
        }
        return [...prev, { productId, quantity: Math.min(20, Math.max(1, quantity)) }];
      });

      showToast(`Added ${product.name} to your cart.`, 'View cart', '/cart');
    },
    [showToast],
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    const clamped = Math.min(20, Math.round(quantity));
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: clamped } : item,
      ),
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((item) => item.id === productId);
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      if (product) {
        showToast(`Removed ${product.name} from cart.`);
      }
    },
    [showToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((item) => item.id === productId);
      if (!product) return;

      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(`Removed ${product.name} from wishlist.`);
          return prev.filter((id) => id !== productId);
        }
        showToast(`Saved ${product.name} to wishlist.`, 'Wishlist', '/wishlist');
        return [...prev, productId];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const resolvedCart = useMemo(() => resolveCartItems(cart, PRODUCTS), [cart]);

  const cartCount = useMemo(
    () => resolvedCart.reduce((sum, entry) => sum + entry.quantity, 0),
    [resolvedCart],
  );

  const cartSubtotal = useMemo(
    () =>
      resolvedCart.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0),
    [resolvedCart],
  );

  const cartShipping = useMemo(() => calculateShipping(cartSubtotal), [cartSubtotal]);
  const cartTotal = cartSubtotal + cartShipping;

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      theme,
      toast,
      cartCount,
      wishlistCount: wishlist.length,
      cartSubtotal,
      cartShipping,
      cartTotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleTheme,
      showToast,
      dismissToast,
    }),
    [
      cart,
      wishlist,
      theme,
      toast,
      cartCount,
      cartSubtotal,
      cartShipping,
      cartTotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleTheme,
      showToast,
      dismissToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
