'use client';
import { useEffect, useState } from 'react';

export interface User {
  name: string;
  email: string;
  coupon?: string;
  couponUsed?: boolean;
  points?: number;
}

const USERS_KEY = 'dripway_users';
const SESSION_KEY = 'dripway_user';
const EVENT = 'dripway_auth_change';

function loadUsers(): Record<string, User> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveUsers(users: Record<string, User>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeSession(u: User | null) {
  if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u));
  else localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event(EVENT));
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(readSession());
    setReady(true);
    const onChange = () => setUser(readSession());
    window.addEventListener(EVENT, onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener('storage', onChange);
    };
  }, []);

  function signup(name: string, email: string, password: string) {
    void password;
    const users = loadUsers();
    const existing = users[email];
    const u: User = existing
      ? { ...existing, name }
      : { name, email, coupon: 'DRIP5000', couponUsed: false, points: 0 };
    if (!u.coupon) u.coupon = 'DRIP5000';
    users[email] = u;
    saveUsers(users);
    writeSession(u);
  }

  function login(email: string, password: string) {
    void password;
    const users = loadUsers();
    const found = users[email];
    const u: User =
      found || { name: email.split('@')[0], email, coupon: 'DRIP5000', couponUsed: false, points: 0 };
    users[email] = u;
    saveUsers(users);
    writeSession(u);
  }

  function logout() {
    writeSession(null);
  }

  function markCouponUsed() {
    const cur = readSession();
    if (!cur) return;
    const updated = { ...cur, couponUsed: true };
    const users = loadUsers();
    users[cur.email] = updated;
    saveUsers(users);
    writeSession(updated);
  }

  function addPoints(amount: number) {
    const cur = readSession();
    if (!cur) return;
    const updated = { ...cur, points: (cur.points || 0) + amount };
    const users = loadUsers();
    users[cur.email] = updated;
    saveUsers(users);
    writeSession(updated);
  }

  return { user, ready, login, signup, logout, markCouponUsed, addPoints };
}