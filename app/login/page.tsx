'use client';
import { useEffect, useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase-browser';

export interface User {
  id: string;
  name: string;
  email: string;
  coupon?: string;
  couponUsed?: boolean;
  points?: number;
}

async function loadProfile(id: string, email: string, fallbackName?: string): Promise<User> {
  const { data } = await supabaseBrowser
    .from('profiles')
    .select('id, email, name, coupon, coupon_used, points')
    .eq('id', id)
    .maybeSingle();

  if (data) {
    return {
      id: data.id,
      name: data.name || fallbackName || email.split('@')[0],
      email: data.email || email,
      coupon: data.coupon || 'DRIP5000',
      couponUsed: !!data.coupon_used,
      points: data.points || 0,
    };
  }

  return {
    id,
    name: fallbackName || email.split('@')[0],
    email,
    coupon: 'DRIP5000',
    couponUsed: false,
    points: 0,
  };
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function refresh() {
      const { data } = await supabaseBrowser.auth.getUser();
      const authUser = data.user;
      if (!authUser) {
        if (mounted) {
          setUser(null);
          setReady(true);
        }
        return;
      }
      const profile = await loadProfile(
        authUser.id,
        authUser.email || '',
        (authUser.user_metadata && authUser.user_metadata.name) || undefined
      );
      if (mounted) {
        setUser(profile);
        setReady(true);
      }
    }

    refresh();

    const { data: sub } = supabaseBrowser.auth.onAuthStateChange((_event, session) => {
      if (session && session.user) {
        loadProfile(
          session.user.id,
          session.user.email || '',
          (session.user.user_metadata && session.user.user_metadata.name) || undefined
        ).then((p) => {
          if (mounted) setUser(p);
        });
      } else {
        if (mounted) setUser(null);
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  async function signup(name: string, email: string, password: string) {
    const { data, error } = await supabaseBrowser.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { name: name.trim() } },
    });
    if (error) throw new Error(error.message);
    if (data.user) {
      const p = await loadProfile(data.user.id, data.user.email || email, name.trim());
      setUser(p);
    }
    return data;
  }

  async function login(email: string, password: string) {
    const { data, error } = await supabaseBrowser.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw new Error(error.message);
    if (data.user) {
      const p = await loadProfile(data.user.id, data.user.email || email);
      setUser(p);
    }
    return data;
  }

  async function logout() {
    await supabaseBrowser.auth.signOut();
    setUser(null);
  }

  async function markCouponUsed() {
    if (!user) return;
    await supabaseBrowser.from('profiles').update({ coupon_used: true }).eq('id', user.id);
    setUser({ ...user, couponUsed: true });
  }

  async function addPoints(amount: number) {
    if (!user) return;
    const next = (user.points || 0) + amount;
    await supabaseBrowser.from('profiles').update({ points: next }).eq('id', user.id);
    setUser({ ...user, points: next });
  }

  return { user, ready, login, signup, logout, markCouponUsed, addPoints };
}