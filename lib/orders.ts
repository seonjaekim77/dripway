'use client';
import { useEffect, useState } from 'react';
import { Product } from './data';

export interface OrderItem extends Product {
  size: string;
  qty: number;
}

export interface Order {
  id: string;
  createdAt: string;
  email?: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  name: string;
  phone: string;
  address: string;
  coupon?: string;
  status: string;
}

const KEY = 'dripway_orders';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setOrders(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  function create(input: Omit<Order, 'id' | 'createdAt' | 'status'>) {
    const id = 'DW' + Date.now().toString().slice(-8);
    const order: Order = {
      ...input,
      id,
      createdAt: new Date().toISOString(),
      status: '결제완료',
    };
    let cur: Order[] = [];
    try {
      cur = JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch {}
    const next = [order, ...cur];
    localStorage.setItem(KEY, JSON.stringify(next));
    setOrders(next);
    return order;
  }

  return { orders, ready, create };
}