"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  courseToCartItem,
  getCartTotal,
  type CartItem,
  type Course,
} from "@/lib/mock-data";

const CART_KEY = "academy-cart";

type CartContextValue = {
  cartItems: CartItem[];
  cartTotal: number;
  isReady: boolean;
  addToCart: (course: Course) => void;
  removeFromCart: (courseSlug: string) => void;
  isInCart: (courseSlug: string) => boolean;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readCartItems(): CartItem[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(CART_KEY);
  if (!stored) return [];

  try {
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) return parsed as CartItem[];
  } catch {
    /* fall through */
  }

  return [];
}

function persistCartItems(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setCartItems(readCartItems());
    setIsReady(true);
  }, []);

  const addToCart = useCallback((course: Course) => {
    setCartItems((prev) => {
      if (prev.some((item) => item.courseSlug === course.slug)) return prev;
      const next = [...prev, courseToCartItem(course)];
      persistCartItems(next);
      return next;
    });
  }, []);

  const removeFromCart = useCallback((courseSlug: string) => {
    setCartItems((prev) => {
      const next = prev.filter((item) => item.courseSlug !== courseSlug);
      persistCartItems(next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    persistCartItems([]);
    setCartItems([]);
  }, []);

  const isInCart = useCallback(
    (courseSlug: string) =>
      cartItems.some((item) => item.courseSlug === courseSlug),
    [cartItems],
  );

  const cartTotal = useMemo(() => getCartTotal(cartItems), [cartItems]);

  const value = useMemo(
    () => ({
      cartItems,
      cartTotal,
      isReady,
      addToCart,
      removeFromCart,
      isInCart,
      clearCart,
    }),
    [
      cartItems,
      cartTotal,
      isReady,
      addToCart,
      removeFromCart,
      isInCart,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
