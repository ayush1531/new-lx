import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/data/products";
import { tokenStore } from "@/lib/tokenStore";

// ─── Types ────────────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  quantity: number;
  color: string;
}

type CartState = CartItem[];

type CartAction =
  | { type: "ADD";    product: Product; color: string }
  | { type: "REMOVE"; productId: string; color: string }
  | { type: "UPDATE"; productId: string; color: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "LOAD";   items: CartItem[] };

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, color?: string) => void;
  removeItem: (productId: string, color: string) => void;
  updateQuantity: (productId: string, color: string, qty: number) => void;
  clearCart: () => void;
};

// ─── Reducer ──────────────────────────────────────────────────────

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "LOAD":
      return action.items;

    case "ADD": {
      const key = `${action.product.id}__${action.color}`;
      const existing = state.find(
        (i) => `${i.product.id}__${i.color}` === key
      );
      if (existing) {
        return state.map((i) =>
          `${i.product.id}__${i.color}` === key
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...state, { product: action.product, quantity: 1, color: action.color }];
    }

    case "REMOVE":
      return state.filter(
        (i) => !(i.product.id === action.productId && i.color === action.color)
      );

    case "UPDATE":
      if (action.quantity <= 0) {
        return state.filter(
          (i) => !(i.product.id === action.productId && i.color === action.color)
        );
      }
      return state.map((i) =>
        i.product.id === action.productId && i.color === action.color
          ? { ...i, quantity: action.quantity }
          : i
      );

    case "CLEAR":
      return [];

    default:
      return state;
  }
}

const GUEST_KEY = "nl_cart_guest";

/** Returns the storage key scoped to the logged-in user, or the guest key. */
function cartKey(userId?: string | null): string {
  return userId ? `nl_cart_${userId}` : GUEST_KEY;
}

function loadFromStorage(key: string): CartItem[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

// ─── Context ──────────────────────────────────────────────────────

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const [isOpen, setIsOpen] = useState(false);
  const currentKey = useRef<string>(cartKey(tokenStore.getUserId()));

  // Rehydrate from localStorage on mount (using the current user's key)
  useEffect(() => {
    const key = cartKey(tokenStore.getUserId());
    currentKey.current = key;
    dispatch({ type: "LOAD", items: loadFromStorage(key) });
  }, []);

  // Persist every change to the current user's key
  useEffect(() => {
    localStorage.setItem(currentKey.current, JSON.stringify(items));
  }, [items]);

  // Listen for auth sign-in / sign-out events to switch carts
  useEffect(() => {
    const handler = (e: Event) => {
      const { type, userId } = (e as CustomEvent<{ type: string; userId?: string }>).detail;
      if (type === "signout") {
        // Clear cart display; guest cart is still in nl_cart_guest
        currentKey.current = GUEST_KEY;
        dispatch({ type: "CLEAR" });
        setIsOpen(false);
      } else if (type === "signin") {
        // Switch to this user's cart
        const key = cartKey(userId);
        currentKey.current = key;
        dispatch({ type: "LOAD", items: loadFromStorage(key) });
      }
    };
    window.addEventListener("nl:auth:change", handler);
    return () => window.removeEventListener("nl:auth:change", handler);
  }, []);

  const openCart   = useCallback(() => setIsOpen(true),  []);
  const closeCart  = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((v) => !v), []);

  const addItem = useCallback((product: Product, color = "") => {
    const resolvedColor = color || product.colors[0] || "";
    dispatch({ type: "ADD", product, color: resolvedColor });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((productId: string, color: string) => {
    dispatch({ type: "REMOVE", productId, color });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, color: string, quantity: number) => {
      dispatch({ type: "UPDATE", productId, color, quantity });
    },
    []
  );

  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items, itemCount, subtotal,
      isOpen, openCart, closeCart, toggleCart,
      addItem, removeItem, updateQuantity, clearCart,
    }),
    [items, itemCount, subtotal, isOpen, openCart, closeCart, toggleCart,
     addItem, removeItem, updateQuantity, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
