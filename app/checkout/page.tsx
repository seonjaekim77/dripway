'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/cart';
import { useAuth } from '@/lib/auth';
import { useOrders } from '@/lib/orders';

export default function CheckoutPage() {
  const { items, total: subtotal, clear, ready } = useCart();
  const { user, ready: authReady, markCouponUsed, addPoints } = useAuth();
  const { orders, ready: ordersReady, create } = useOrders();
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  useEffect(() => {
    if (!ordersReady) return;
    if (orders.length > 0) {
      const last = orders[0];
      setName(last.name || '');
      setPhone(last.phone || '');
      setAddress(last.address || '');
    } else if (user) {
      setName(user.name || '');
    }
  }, [ordersReady, orders, user]);

  if (!ready || !authReady || !ordersReady) {
    return <div className="pt-32 text-center text-gray-500">로딩...</div>;
  }

  if (!user) {
    return (
      <div className="pt-32 max-w-md mx-auto px-6 text-center">
        <p className="text-gray-400 mb-6">주문하려면 로그인이 필요합니다.</p>
        <Link href="/login" className="btn-blood inline-block px-8 py-4 rounded-sm">
          로그인하기 →
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 max-w-md mx-auto px-6 text-center">
        <p className="text-gray-400 mb-6">장바구니가 비어 있습니다.</p>
        <Link href="/shop" className="btn-blood inline-block px-8 py-4 rounded-sm">
          쇼핑하러 가기 →
        </Link>
      </div>
    );
  }

  const shipping = subtotal >= 50000 ? 0 : 3000;
  const discount = couponApplied ? Math.min(5000, subtotal) : 0;
  const total = subtotal + shipping - discount;

  function applyCoupon() {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (user && user.coupon === code && !user.couponUsed) {
      setCouponApplied(true);
      alert('쿠폰이 적용되었습니다. (5,000원 할인)');
    } else {
      setCouponApplied(false);
      alert('사용할 수 없는 쿠폰입니다.');
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    if (!name.trim() || !phone.trim() || !address.trim()) {
      alert('이름, 연락처, 주소를 모두 입력해 주세요.');
      return;
    }
    const order = create({
      email: user.email,
      items,
      subtotal,
      discount,
      shipping,
      total,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      coupon: couponApplied ? user.coupon : undefined,
    });
    if (couponApplied) markCouponUsed();
    addPoints(Math.floor(total * 0.01));
    clear();
    alert(`주문이 완료되었습니다. 주문번호 ${order.id}`);
    router.push('/account');
  }

  return (
    <div className="pt-24 max-w-5xl mx-auto px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-3">CHECKOUT</p>
      <h1 className="text-4xl font-black italic mb-10">주문 / 결제</h1>

      <div className="grid md:grid-cols-[1fr_380px] gap-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs text-gray-400 mb-2">이름</label>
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
            <label className="block text-xs text-gray-400 mb-2">쿠폰 코드</label>
            <div className="flex gap-2">
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                className="flex-1 bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
                placeholder="DRIP5000"
              />
              <button type="button" onClick={applyCoupon} className="btn-ghost px-5 py-3 text-sm rounded-sm">
                적용
              </button>
            </div>
            {couponApplied && <p className="text-xs text-[#ff1e1e] mt-2">쿠폰 적용됨 (-₩5,000)</p>}
          </div>

          <button type="submit" className="btn-blood w-full py-4 rounded-sm mt-4">
            주문 완료하기
          </button>
        </form>

        <aside className="border border-white/10 p-6 h-fit">
          <h2 className="font-bold mb-4">주문 요약</h2>
          <div className="space-y-3 text-sm">
            {items.map((it) => (
              <div key={`${it.id}-${it.size}`} className="flex justify-between gap-3">
                <span className="text-gray-300">
                  {it.name} / {it.size} × {it.qty}
                </span>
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
              <span>{shipping === 0 ? '무료' : `₩${shipping.toLocaleString()}`}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#ff1e1e]">
                <span>쿠폰 할인</span>
                <span>-₩{discount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-black border-t border-white/10 pt-3 mt-3">
              <span>총 결제 금액</span>
              <span>₩{total.toLocaleString()}</span>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 mt-4">
            데모 결제입니다. 적립 예정: {Math.floor(total * 0.01).toLocaleString()} P
          </p>
        </aside>
      </div>
    </div>
  );
}