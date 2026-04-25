import { jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState } from "react";
const CartContext = createContext(void 0);
const STORAGE_KEY = "myntra_cart";
const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);
  const matchKey = (i, id, size) => i.product._id === id && (size ? i.size === size : true);
  const addItem = (product, size) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => matchKey(i, product._id, size));
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, quantity: 1, size }];
    });
  };
  const removeItem = (id, size) => setItems((prev) => prev.filter((i) => !matchKey(i, id, size)));
  const updateQty = (id, qty, size) => setItems(
    (prev) => prev.map((i) => matchKey(i, id, size) ? { ...i, quantity: Math.max(1, qty) } : i).filter((i) => i.quantity > 0)
  );
  const clear = () => setItems([]);
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + i.quantity * i.product.price, 0);
  return /* @__PURE__ */ jsx(CartContext.Provider, { value: { items, count, total, addItem, removeItem, updateQty, clear }, children });
};
const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
export {
  CartProvider,
  useCart
};
