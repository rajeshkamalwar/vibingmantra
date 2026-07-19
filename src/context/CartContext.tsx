import React, { createContext, useContext, useState, useEffect } from "react";
import type { Product } from "../data/products";
import { parseStoredCart, readStorage, writeStorage, type StoredCartItem } from "../lib/storefront";

export type CartItem = StoredCartItem;

interface CartContextType {
  cartItems: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  total: number;
  shippingFee: number;
  freeShippingThreshold: number;
  isFreeShipping: boolean;
  amountNeededForFreeShipping: number;
  giftNote: string;
  setGiftNote: (note: string) => void;
  ritualWrapping: boolean;
  setRitualWrapping: (wrap: boolean) => void;
  totalQuantity: number;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    return parseStoredCart(readStorage(localStorage, "vibing_mantra_cart"));
  });

  const [giftNote, setGiftNoteState] = useState<string>(() => {
    return readStorage(localStorage, "vibing_mantra_gift_note") || "";
  });

  const [ritualWrapping, setRitualWrappingState] = useState<boolean>(() => {
    return readStorage(localStorage, "vibing_mantra_ritual_wrap") === "true";
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    writeStorage(localStorage, "vibing_mantra_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    writeStorage(localStorage, "vibing_mantra_gift_note", giftNote);
  }, [giftNote]);

  useEffect(() => {
    writeStorage(localStorage, "vibing_mantra_ritual_wrap", String(ritualWrapping));
  }, [ritualWrapping]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addItem = (product: Product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        showToast(`Updated ${product.name} quantity in cart!`);
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      showToast(`Added ${product.name} to ritual cart!`);
      return [...prevItems, { product, quantity }];
    });
  };

  const removeItem = (productId: string) => {
    const item = cartItems.find((i) => i.product.id === productId);
    if (item) {
      showToast(`Removed ${item.product.name} from cart.`);
    }
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setGiftNoteState("");
    setRitualWrappingState(false);
  };

  const setGiftNote = (note: string) => {
    setGiftNoteState(note);
  };

  const setRitualWrapping = (wrap: boolean) => {
    setRitualWrappingState(wrap);
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const freeShippingThreshold = 1499;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  // standard shipping: ₹99, free above threshold
  const baseShippingFee = subtotal > 0 ? (isFreeShipping ? 0 : 99) : 0;
  
  // ritual wrapping costs flat ₹149
  const wrappingCost = ritualWrapping ? 149 : 0;

  const shippingFee = baseShippingFee;
  const total = subtotal + baseShippingFee + wrappingCost;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        subtotal,
        total,
        shippingFee,
        freeShippingThreshold,
        isFreeShipping,
        amountNeededForFreeShipping,
        giftNote,
        setGiftNote,
        ritualWrapping,
        setRitualWrapping,
        totalQuantity,
        toastMessage,
        showToast
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// This module intentionally exports the provider and its matching hook together.
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
