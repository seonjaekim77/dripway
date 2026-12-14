'use client';
import { useEffect, useState } from 'react';

const KEY = 'dripway_wishlist';
const EVENT = 'dripway_wishlist_change';

function read(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

function write(ids: string[]) {
  localStorage.setItem(KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event(EVENT));
}

export function useWishlist() {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIds(read());
    setReady(true);
    const onChange = () => setIds(read());
    window.addEventListener(EVENT, onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener('storage', onChange);
    };
  }, []);

  function toggle(id: string) {
    const cur = read();
    write(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  }

  function remove(id: string) {
    write(read().filter((x) => x !== id));
  }

  function has(id: string) {
    return ids.includes(id);
  }

  return { ids, ready, toggle, remove, has };
}