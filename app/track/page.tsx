'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function TrackPage() {
  const router = useRouter();
  const [id, setId] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    const oid = id.trim().toUpperCase();
    if (!oid) return;
        const res = await fetch('/api/orders?id=' + encodeURIComponent(oid) + '&phone=' + encodeURIComponent(phone));
    if (!res.ok) {
      setErr('not found');
      return;
    }
    localStorage.setItem('dripway_order_phone', phone.trim());
    router.push('/order/' + oid);
  }

  return (
    <div className="pt-24 max-w-md mx-auto px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-3">ORDER TRACK</p>
      <h1 className="text-4xl font-black italic mb-8">주문 조회</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs text-gray-400 mb-2">주문번호</label>
          <input value={id} onChange={(e) => setId(e.target.value)} className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]" placeholder="DW-XXXXXX" />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-2">연락처 뒤 4자리</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]" placeholder="4635" />
        </div>
        {err && <p className="text-sm text-[#ff1e1e]">{err}</p>}
        <button type="submit" className="btn-blood w-full py-4 rounded-sm">조회하기</button>
      </form>
    </div>
  );
}
