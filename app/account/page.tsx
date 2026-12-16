'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { useWishlist } from '@/lib/wishlist';
import { products } from '@/lib/data';
import WishlistButton from '@/app/components/WishlistButton';

type OrderRow = {
  id: string;
  created_at: string;
  total: number;
  status: string;
  tracking_company?: string | null;
  tracking_no?: string | null;
  address?: string | null;
  items: { name: string; size: string; qty: number }[];
};

export default function AccountPage() {
  const { user, ready, logout } = useAuth();
  const { ids } = useWishlist();
  const router = useRouter();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      setOrders([]);
      setLoaded(true);
      return;
    }
    fetch('/api/orders/mine?email=' + encodeURIComponent(user.email))
      .then((r) => r.json())
      .then((d) => setOrders(Array.isArray(d) ? d : []))
      .finally(() => setLoaded(true));
  }, [ready, user]);

  if (!ready) return <div className="pt-32 text-center text-gray-500">로딩...</div>;

  if (!user) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center px-6">
        <p className="text-gray-400 mb-6">로그인이 필요합니다.</p>
        <Link href="/login" className="btn-blood px-8 py-4 rounded-sm">로그인하기 →</Link>
      </div>
    );
  }

  const wishlistProducts = products.filter((p) => ids.includes(p.id));

  return (
    <div className="pt-24 max-w-5xl mx-auto px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-3">MY ACCOUNT</p>

      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-4xl font-black italic mb-2">{user.name}님</h1>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
        <button
          onClick={() => { logout(); router.push('/'); }}
          className="text-sm text-gray-400 hover:text-[#ff1e1e] underline"
        >
          로그아웃
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-14">
        <div className="border border-white/10 p-5">
          <p className="text-xs text-gray-500 mb-2">포인트</p>
          <p className="text-2xl font-black text-[#ff1e1e]">{(user.points || 0).toLocaleString()} P</p>
          <p className="text-[11px] text-gray-500 mt-2">결제 금액의 1% 적립</p>
        </div>
        <div className="border border-white/10 p-5">
          <p className="text-xs text-gray-500 mb-2">회원 쿠폰</p>
          {user.coupon && !user.couponUsed ? (
            <>
              <p className="text-xl font-black">{user.coupon}</p>
              <p className="text-[11px] text-gray-500 mt-2">5,000원 할인 · 결제 시 입력</p>
            </>
          ) : (
            <p className="text-sm text-gray-500">{user.couponUsed ? '사용 완료' : '쿠폰 없음'}</p>
          )}
        </div>
        <div className="border border-white/10 p-5">
          <p className="text-xs text-gray-500 mb-2">주문</p>
          <p className="text-2xl font-black">{orders.length}건</p>
          <p className="text-[11px] text-gray-500 mt-2">로그인 이메일 기준</p>
        </div>
      </div>

      <section className="mb-14">
        <h2 className="text-2xl font-black italic mb-5">주문 내역</h2>
        {!loaded ? (
          <p className="text-sm text-gray-500">로딩...</p>
        ) : orders.length === 0 ? (
          <p className="text-sm text-gray-500">아직 주문 내역이 없습니다.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => (
              <Link
                key={o.id}
                href={'/order/' + o.id}
                className="block border border-white/10 p-5 hover:border-[#e50914] transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-bold text-sm">{o.id}</p>
                    <p className="text-xs text-gray-500">{new Date(o.created_at).toLocaleString('ko-KR')}</p>
                  </div>
                  <span className="text-xs border border-[#ff1e1e]/60 text-[#ff1e1e] px-2 py-0.5">{o.status}</span>
                </div>
                <div className="space-y-1 text-sm text-gray-300">
                  {o.items.map((it, idx) => (
                    <p key={idx}>{it.name} / {it.size} / {it.qty}개</p>
                  ))}
                </div>
                {o.tracking_no && (
                  <p className="text-xs text-gray-400 mt-2">
                    배송: {o.tracking_company || '택배'} / {o.tracking_no}
                  </p>
                )}
                <div className="border-t border-white/10 mt-3 pt-3 flex justify-between text-sm">
                  <span className="text-gray-500">상세·배송추적 보기 →</span>
                  <span className="font-bold">₩{o.total.toLocaleString()}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-black italic mb-5">찜한 상품 ({wishlistProducts.length})</h2>
        {wishlistProducts.length === 0 ? (
          <p className="text-sm text-gray-500">찜한 상품이 없습니다. 상품 카드의 하트를 눌러보세요.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {wishlistProducts.map((p) => (
              <Link key={p.id} href={'/shop/' + p.id} className="group">
                <div className="aspect-square bg-neutral-900 mb-3 overflow-hidden border border-white/10 rounded-sm relative">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                  <WishlistButton
                    id={p.id}
                    className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-black/50 backdrop-blur text-white/80 hover:text-[#ff1e1e]"
                  />
                </div>
                <p className="text-xs text-gray-500">{p.brand}</p>
                <p className="font-medium text-sm">{p.name}</p>
                <p className="font-bold">₩{p.price.toLocaleString()}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}