'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { BANK, ORDER_STEPS } from '@/lib/bank';

type Order = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  address: string;
  items: { name: string; size: string; qty: number; price: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: string;
  tracking_company?: string | null;
  tracking_no?: string | null;
};

function trackingUrl(company: string | null | undefined, no: string) {
  const n = encodeURIComponent(no);
  if (company && company.includes('CJ')) return 'https://trace.cjlogistics.com/next/tracking.html?wblNo=' + n;
  if (company && company.includes('우체국')) return 'https://service.epost.go.kr/trace.RetrieveDomRigiTraceList.comm?sid1=' + n;
  if (company && company.includes('한진')) return 'https://www.hanjin.com/kor/CMS/DeliveryMgr/WaybillResult.do?mCode=MN038&schLang=KR&wblnumText2=' + n;
  if (company && company.includes('롯데')) return 'https://www.lotteglogis.com/home/reservation/tracking/linkView?InvNo=' + n;
  return 'https://search.naver.com/search.naver?query=' + encodeURIComponent((company || '택배') + ' ' + no + ' 배송조회');
}

export default function OrderPage() {
  const params = useParams<{ id: string }>();
  const id = String(params.id);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  async function load() {
    setLoading(true);
    const phone = localStorage.getItem('dripway_order_phone') || '';
    const res = await fetch('/api/orders?id=' + encodeURIComponent(id) + '&phone=' + encodeURIComponent(phone
      
    ), { cache: 'no-store' });
    const data = await res.json();
    if (res.ok) { setOrder(data); setError(''); }
    else setError(data.error || 'not found');
    setLoading(false);
  }

  async function cancelOrder() {
    if (!order || cancelling) return;
    if (order.status !== '입금대기') {
      alert('입금 확인 이후에는 취소할 수 없습니다. 고객센터로 문의해 주세요.');
      return;
    }
    if (!confirm('주문을 취소하시겠습니까?')) return;
    setCancelling(true);
    try {
      const phone = localStorage.getItem('dripway_order_phone') || '';
      const res = await fetch('/api/orders/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: order.id, phone: phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert('취소 실패: ' + (data.error || ''));
        setCancelling(false);
        return;
      }
      await load();
    } catch (err: any) {
      alert('취소 중 오류: ' + (err.message || ''));
    }
    setCancelling(false);
  }

  useEffect(() => { load(); }, [id]);

  if (loading) return <div className="pt-32 text-center text-gray-500">loading...</div>;

  if (error || !order) {
    return (
      <div className="pt-32 text-center">
        <p className="text-gray-400 mb-6">{error || 'not found'}</p>
        <Link href="/track" className="btn-blood inline-block px-8 py-4">track order</Link>
      </div>
    );
  }

  const stepIdx = ORDER_STEPS.indexOf(order.status as (typeof ORDER_STEPS)[number]);

  return (
    <div className="pt-24 max-w-3xl mx-auto px-5 md:px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-3">ORDER TRACKING</p>
      <h1 className="text-3xl md:text-4xl font-black italic mb-2">Order {order.id}</h1>
      <p className="text-xs text-gray-500 mb-10">{new Date(order.created_at).toLocaleString('ko-KR')}</p>

      <div className="flex items-center justify-between mb-10">
        {ORDER_STEPS.map((s, i) => (
          <div key={s} className="flex-1 text-center">
            <div className={'w-3 h-3 mx-auto rounded-full ' + (i <= stepIdx ? 'bg-[#e50914]' : 'bg-white/20')} />
            <p className={'text-[10px] md:text-xs mt-2 ' + (i <= stepIdx ? 'text-white' : 'text-gray-600')}>{s}</p>
          </div>
        ))}
      </div>

      {order.status === '입금대기' && (
        <div className="border border-[#e50914] bg-[#1a0000] p-5 mb-8">
          <p className="font-bold text-[#ff1e1e] mb-2">입금 안내</p>
          <p className="text-sm">{BANK.bank} {BANK.account} (예금주: {BANK.holder})</p>
          <p className="text-sm">금액: ₩{order.total.toLocaleString()}</p>
          <p className="text-sm">입금자명: <strong className="text-white">{order.name}</strong></p>
        </div>
      )}

      {order.status === '취소됨' && (
        <div className="border border-white/20 p-5 mb-8 text-sm text-gray-400">
          주문이 취소되었습니다.
        </div>
      )}

      {(order.tracking_no || order.tracking_company || order.status === '배송중' || order.status === '배송완료') && (
        <div className="border border-[#e50914]/40 p-5 mb-8">
          <p className="font-bold mb-3">배송 정보</p>
          <div className="grid grid-cols-[80px_1fr] gap-y-2 text-sm items-center">
            <span className="text-gray-500">택배사</span>
            <span className="text-white font-semibold">{order.tracking_company || '미입력'}</span>
            <span className="text-gray-500">운송장</span>
            <div className="flex items-center gap-3">
              <span className="text-white font-bold text-base">{order.tracking_no || '아직 등록 전'}</span>
              {order.tracking_no && (
                <a
                  href={trackingUrl(order.tracking_company, order.tracking_no)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs border border-[#e50914] text-[#ff1e1e] px-3 py-1 hover:bg-[#e50914] hover:text-white transition"
                >
                  배송 조회 →
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="border border-white/10 p-5 mb-8 text-sm">
        <p className="font-bold mb-3">주문 상품</p>
        <div className="space-y-2">
          {order.items.map((it, i) => (
            <div key={i} className="flex justify-between gap-3">
              <span className="text-gray-300">{it.name} / {it.size} x {it.qty}</span>
              <span>₩{(it.price * it.qty).toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 mt-4 pt-3 space-y-1">
          <div className="flex justify-between"><span className="text-gray-400">상품 금액</span><span>₩{order.subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">배송비</span><span>{order.shipping === 0 ? '무료' : '₩' + order.shipping.toLocaleString()}</span></div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#ff1e1e]"><span>쿠폰 할인</span><span>-₩{order.discount.toLocaleString()}</span></div>
          )}
          <div className="flex justify-between font-black text-base pt-2"><span>총 금액</span><span>₩{order.total.toLocaleString()}</span></div>
        </div>
      </div>

      <div className="border border-white/10 p-5 mb-10 text-sm text-gray-400">
        <p>{order.name}</p>
        <p>{order.phone}</p>
        <p>{order.address}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button onClick={load} className="btn-ghost px-5 py-3 text-sm">새로고침</button>
        <Link href="/track" className="btn-ghost px-5 py-3 text-sm">주문 조회</Link>
        <Link href="/shop" className="btn-blood px-5 py-3 text-sm">쇼핑</Link>
        {order.status === '입금대기' && (
          <button onClick={cancelOrder} disabled={cancelling} className="border border-white/20 px-5 py-3 text-sm text-gray-400 hover:text-red-400 hover:border-red-400 transition disabled:opacity-50">
            {cancelling ? '취소 중...' : '주문 취소'}
          </button>
        )}
      </div>
    </div>
  );
}