'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { BANK, ORDER_STEPS } from '@/lib/bank';

export default function OrderPage() {
  const params = useParams<{ id: string }>();
  const id = String(params.id);
  const [order, setOrder] = useState<any>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const phone = localStorage.getItem('dripway_order_phone') || '';
    const res = await fetch('/api/orders?id=' + id + '&phone=' + phone, { cache: 'no-store' });
    const data = await res.json();
    if (res.ok) setOrder(data);
    else setError('order not found');
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [id]);

  if (loading) return <div className="pt-32 text-center text-gray-500">loading...</div>;
  if (error) return (
    <div className="pt-32 text-center">
      <p className="text-gray-400 mb-6">{error}</p>
      <Link href="/track" className="btn-blood inline-block px-8 py-4">track order</Link>
    </div>
  );

  const stepIdx = ORDER_STEPS.indexOf(order.status);

  return (
    <div className="pt-24 max-w-3xl mx-auto px-6 pb-24">
      <h1 className="text-3xl font-black italic mb-2">Order {order.id}</h1>
      <p className="text-xs text-gray-500 mb-8">{new Date(order.created_at).toLocaleString('ko-KR')}</p>

      <div className="flex justify-between mb-10">
        {ORDER_STEPS.map((s, i) => (
          <div key={s} className="flex-1 text-center">
            <div className={'w-3 h-3 mx-auto rounded-full ' + (i <= stepIdx ? 'bg-[#e50914]' : 'bg-white/20')} />
            <p className="text-[10px] mt-2">{s}</p>
          </div>
        ))}
      </div>

      {order.status === '입금대기' && (
        <div className="border border-[#e50914] p-5 mb-8 text-sm">
          <p className="font-bold text-[#ff1e1e] mb-2">입금 안내</p>
          <p>{BANK.bank} {BANK.account} ({BANK.holder})</p>
          <p>금액: ₩{order.total.toLocaleString()}</p>
          <p>입금자명: {order.name}</p>
        </div>
      )}

      <div className="border border-white/10 p-5 mb-8 text-sm">
        {order.items.map((it: any, i: number) => (
          <p key={i}>{it.name} / {it.size} x {it.qty}</p>
        ))}
        <p className="mt-3 font-bold">₩{order.total.toLocaleString()}</p>
      </div>

      <div className="border border-white/10 p-5 mb-10 text-sm text-gray-400">
        <p>{order.name}</p>
        <p>{order.phone}</p>
        <p>{order.address}</p>
      </div>

      <div className="flex gap-3">
        <button onClick={load} className="btn-ghost px-5 py-3 text-sm">새로고침</button>
        <Link href="/track" className="btn-ghost px-5 py-3 text-sm">주문 조회</Link>
        <Link href="/shop" className="btn-blood px-5 py-3 text-sm">쇼핑</Link>
      </div>
    </div>
  );
}