'use client';
import { useEffect, useState } from 'react';
import { Product } from './data';

export interface CartItem extends Product {
  size: string;
  qty: number;
}

const KEY = 'dripway_cart';
const EVENT = 'dripway_cart_change';

function readCart(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(EVENT));
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(readCart());
    setReady(true);
    const onChange = () => setItems(readCart());
    window.addEventListener(EVENT, onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener('storage', onChange);
    };
  }, []);

  function add(product: Product, size: string, qty = 1) {
    const cur = readCart();
    const i = cur.findIndex((x) => x.id === product.id && x.size === size);
    if (i >= 0) cur[i] = { ...cur[i], qty: cur[i].qty + qty };
    else cur.push({ ...product, size, qty });
    writeCart(cur);
  }

  function changeQty(id: string, size: string, delta: number) {
    const next = readCart()
      .map((x) => (x.id === id && x.size === size ? { ...x, qty: x.qty + delta } : x))
      .filter((x) => x.qty > 0);
    writeCart(next);
  }

  function remove(id: string, size: string) {
    writeCart(readCart().filter((x) => !(x.id === id && x.size === size)));
  }

  function clear() {
    writeCart([]);
  }

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return { items, ready, add, changeQty, remove, clear, total, count };
}