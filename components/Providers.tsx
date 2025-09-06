'use client';
import { ReactNode, useEffect } from "react";
import { create } from "zustand";

type Item = { id: string; title: string; price: number; image: string; qty: number };
type CartState = {
  items: Item[];
  add: (item: Item) => void;
  remove: (id: string) => void;
  clear: () => void;
  setQty: (id: string, qty: number) => void;
};

export const useCart = create<CartState>((set, get) => ({
  items: [],
  add: (item) => {
    const exists = get().items.find(i => i.id === item.id);
    if (exists) set({ items: get().items.map(i => i.id === item.id ? { ...i, qty: i.qty + item.qty } : i) });
    else set({ items: [...get().items, item] });
    localStorage.setItem("cart", JSON.stringify(get().items));
  },
  remove: (id) => { set({ items: get().items.filter(i => i.id !== id) }); localStorage.setItem("cart", JSON.stringify(get().items)); },
  clear: () => { set({ items: [] }); localStorage.removeItem("cart"); },
  setQty: (id, qty) => { set({ items: get().items.map(i => i.id === id ? { ...i, qty } : i) }); localStorage.setItem("cart", JSON.stringify(get().items)); },
}));

export default function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) useCart.setState({ items: JSON.parse(saved) });
  }, []);
  return <>{children}</>;
}
