import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";

export interface CartItem {
  code: string;
  name: string;
  category: string;
  price: string; // e.g. "$1,240"
  img: string;
  size: "S" | "M" | "L";
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (code: string, size: "S" | "M" | "L") => void;
  updateQuantity: (code: string, size: "S" | "M" | "L", quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("void_archive_cart");
      if (stored) {
        setCart(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load cart", e);
    }
    setIsLoaded(true);
  }, []);

  // Sync cart to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("void_archive_cart", JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  const addToCart = (newItem: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.code === newItem.code && item.size === newItem.size
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        toast.success(`Incremented quantity of ${newItem.name} (${newItem.size})`);
        return updated;
      } else {
        toast.success(`Added ${newItem.name} (${newItem.size}) to your selection`);
        return [...prev, { ...newItem, quantity: 1 }];
      }
    });
    // Auto-open drawer for premium user feedback
    setIsCartOpen(true);
  };

  const removeFromCart = (code: string, size: "S" | "M" | "L") => {
    setCart((prev) => {
      const item = prev.find((i) => i.code === code && i.size === size);
      if (item) {
        toast.error(`Removed ${item.name} (${size})`);
      }
      return prev.filter((i) => !(i.code === code && i.size === size));
    });
  };

  const updateQuantity = (code: string, size: "S" | "M" | "L", quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(code, size);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.code === code && item.size === size ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    toast.success("Archive selections cleared");
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const cartTotal = cart.reduce((acc, item) => {
    const rawPrice = parseFloat(item.price.replace(/[$,]/g, ""));
    return acc + rawPrice * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
