'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { useAuth } from '@/lib/auth';
import { BANK } from '@/lib/bank';

export default function CheckoutPage() {
  const { items, total: subtotal, clear, ready } = useCart();
  const { user, ready: authReady, addPoints } = useAuth();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [addressDetail, setAddressDetail] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) setName((n) => n || user.name || '');
  }, [user]);

  if (!ready || !authReady) {
    return <div className="pt-32 text-center text-gray-500">로딩...</div>;
  }

  if (!user) {
    return (
      <div className="pt-32 text-center">
        <p className="text-gray-400 mb-6">주문하려면 로그인이 필요합니다.</p>
        <Link href="/login" className="btn-blood inline-block px-8 py-4">로그인하기</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 text-center">
        <p className="text-gray-400 mb-6">장바구니가 비어 있습니다.</p>
        <Link href="/shop" className="btn-blood inline-block px-8 py-4">쇼핑하러 가기</Link>
      </div>
    );
  }

  const shipping = subtotal >= 50000 ? 0 : 3000;
  const total = subtotal + shipping;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.stopPropagation();

    if (busy) return;

    const u = user;
    if (!u) {
      alert('로그인이 필요합니다.');
      return;
    }
    if (!name.trim() || !phone.trim() || !address.trim()) {
      alert('이름, 연락처, 주소를 모두 입력해 주세요.');
      return;
    }

    const fullAddress = addressDetail.trim()
      ? address.trim() + ' ' + addressDetail.trim()
      : address.trim();

    setBusy(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: u.email,
          address: fullAddress,
          items: items,
          subtotal: subtotal,
          discount: 0,
          shipping: shipping,
          total: total,
        }),
      });

      const text = await res.text();
      let data: any = {};
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: 'invalid response' };
      }

      if (!res.ok) {
        alert('주문 실패: ' + (data.error || 'unknown'));
        setBusy(false);
        return;
      }

      addPoints(Math.floor(total * 0.01));
      localStorage.setItem('dripway_order_phone', phone.trim());
      const prev = JSON.parse(localStorage.getItem('dripway_order_ids') || '[]');
      localStorage.setItem('dripway_order_ids', JSON.stringify([data.id, ...prev]));
      clear();
      window.location.href = '/order/' + data.id;
    } catch (err: any) {
      alert('주문 중 오류: ' + (err.message || ''));
      setBusy(false);
    }
  }

  return (
    <div className="pt-24 max-w-5xl mx-auto px-5 md:px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-3">CHECKOUT</p>
      <h1 className="text-4xl font-black italic mb-4">주문 / 무통장입금</h1>
      <p className="text-sm text-gray-400 mb-10">
        주문 후 안내되는 계좌로 {BANK.deadlineHours}시간 내 입금해 주세요. 입금 확인 후 배송이 시작됩니다.
      </p>

      {/* 입금 계좌 — 크게 강조 */}
      <div className="border-2 border-[#e50914] bg-[#1a0000] p-5 md:p-6 mb-10 rounded-sm">
        <p className="text-[10px] tracking-[0.3em] text-[#ff1e1e] mb-3">DEPOSIT ACCOUNT</p>
        <div className="grid md:grid-cols-[1fr_auto] gap-4 items-center">
          <div>
            <p className="text-xl md:text-3xl font-black mb-1">{BANK.bank}</p>
            <p className="text-2xl md:text-4xl font-black tracking-tight text-[#ff1e1e] mb-1">
              {BANK.account}
            </p>
            <p className="text-sm text-gray-400">예금주: {BANK.holder}</p>
          </div>
          <div className="text-sm text-gray-300 leading-relaxed md:text-right">
            <p>총 입금 금액</p>
            <p className="text-3xl md:text-4xl font-black text-white">₩{total.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">입금자명: 주문자 이름과 동일하게</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-[1fr_380px] gap-10">
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="block text-xs text-gray-400 mb-2">입금자명 / 주문자 이름</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
              placeholder="홍길동"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-2">연락처</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
              placeholder="010-0000-0000"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-2">배송지 주소</label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
              placeholder="서울시 ..."
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-2">상세 주소</label>
            <input
              value={addressDetail}
              onChange={(e) => setAddressDetail(e.target.value)}
              className="w-full bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
              placeholder="아파트/동 호수, 호수 등"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="btn-blood w-full py-4 rounded-sm mt-4 disabled:opacity-60"
          >
            {busy ? '주문 처리 중...' : '주문하기 (무통장입금)'}
          </button>
        </form>

        <aside className="border border-white/10 p-6 h-fit">
          <h2 className="font-bold mb-4">주문 요약</h2>
          <div className="space-y-3 text-sm">
            {items.map((it) => (
              <div key={it.id + '-' + it.size} className="flex justify-between gap-3">
                <span className="text-gray-300">{it.name} / {it.size} x {it.qty}</span>
                <span>₩{(it.price * it.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 mt-5 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">상품 금액</span>
              <span>₩{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">배송비</span>
              <span>{shipping === 0 ? '무료' : '₩' + shipping.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-lg font-black border-t border-white/10 pt-3 mt-3">
              <span>총 입금 금액</span>
              <span>₩{total.toLocaleString()}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}