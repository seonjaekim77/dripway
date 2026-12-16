'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { products } from '@/lib/data';
import WishlistButton from '@/app/components/WishlistButton';

export default function Home() {
  const featured = products.slice(0, 2);
  const heroItems = products.slice(0, 2);
  const [idx, setIdx] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (heroItems.length < 2) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % heroItems.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [heroItems.length]);

  const current = heroItems[idx];

  function buyNow(p: typeof products[number]) {
    if (!p.sizes || p.sizes.length === 0) return;
    const item = {
      id: p.id,
      name: p.name,
      size: p.sizes[0],
      qty: 1,
      price: p.price,
    };
    localStorage.setItem('dripway_buynow', JSON.stringify(item));
    router.push('/checkout?buy=1');
  }

  return (
    <div>
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-[#140002] z-0" />
        <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-[760px] h-[760px] rounded-full bg-red-700/25 blur-[160px] z-0" />
        <div className="absolute left-1/4 bottom-0 w-[500px] h-[500px] rounded-full bg-red-900/20 blur-[140px] z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 pt-24 pb-16 w-full grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div>
            <p className="text-[10px] md:text-xs tracking-[0.25em] md:tracking-[0.35em] text-[#ff1e1e] mb-5 md:mb-6">
              HIGH QUALITY REPLICA · STREET CULTURE
            </p>
            <div className="mb-6">
              <img
                src="/logo.png"
                alt="DRIPWAY"
                className="w-[260px] md:w-[520px] h-auto drop-shadow-[0_0_32px_rgba(229,9,20,0.6)]"
              />
            </div>
            <p className="text-base md:text-xl text-gray-200 max-w-xl mb-2">
              프리미엄 레플리카 스트릿웨어
            </p>
            <p className="text-sm md:text-base text-gray-400 mb-8 md:mb-10">
              글로벌 스트릿 브랜드를, 더 합리적인 가격으로.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/shop" className="btn-blood inline-block px-6 md:px-8 py-3.5 md:py-4 rounded-sm whitespace-nowrap text-sm md:text-base">
                지금 쇼핑하기 →
              </Link>
              <Link href="/about" className="btn-ghost inline-block px-6 md:px-8 py-3.5 md:py-4 rounded-sm whitespace-nowrap text-sm md:text-base">
                브랜드 소개
              </Link>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="absolute inset-0 bg-red-700/20 blur-[80px] rounded-full" />
            <div className="relative aspect-square bg-neutral-950 border border-white/10 rounded-sm overflow-hidden card-hover">
              {heroItems.map((p, i) => (
                <Link
                  key={p.id}
                  href={'/shop/' + p.id}
                  aria-label={p.name}
                  className={'absolute inset-0 block transition-opacity duration-700 ease-in-out ' + (i === idx ? 'opacity-100' : 'opacity-0 pointer-events-none')}
                >
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </Link>
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end pointer-events-none">
                <div>
                  <p className="text-[10px] tracking-[0.25em] text-[#ff1e1e]">FEATURED</p>
                  <p className="text-sm font-bold">{current.name}</p>
                </div>
                <p className="text-sm font-bold">₩{current.price.toLocaleString()}</p>
              </div>

              <div className="absolute top-4 right-4 z-20 flex gap-2">
                {heroItems.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    aria-label={'상품 ' + (i + 1)}
                    className={'h-1.5 rounded-full transition-all ' + (i === idx ? 'w-6 bg-[#e50914]' : 'w-1.5 bg-white/40 hover:bg-white/70')}
                  />
                ))}
              </div>

              <button
                onClick={(e) => { e.preventDefault(); buyNow(current); }}
                className="absolute bottom-16 right-4 z-20 btn-blood px-4 py-2 text-xs rounded-sm"
              >
                바로 구매
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-gray-500 animate-pulse">
          SCROLL ↓
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-6 py-20 md:py-24">
        <div className="flex justify-between items-baseline mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-black italic">
            BEST<span className="text-[#ff1e1e]">SELLER</span>
          </h2>
          <Link href="/shop" className="text-sm text-gray-400 hover:text-[#ff1e1e]">
            전체 보기 →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((p) => (
            <Link key={p.id} href={'/shop/' + p.id} className="group">
              <div className="aspect-square bg-neutral-900 mb-3 overflow-hidden card-hover border border-white/10 rounded-sm relative">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                <WishlistButton
                  id={p.id}
                  className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-black/50 backdrop-blur text-white/80 hover:text-[#ff1e1e]"
                />
              </div>
              <p className="text-xs text-gray-500">{p.brand}</p>
              <p className="font-medium text-xs md:text-sm">{p.name}</p>
              <div className="flex items-center justify-between mt-1">
                <p className="font-bold text-sm md:text-base">₩{p.price.toLocaleString()}</p>
                <span className="text-[10px] border border-[#ff1e1e]/60 text-[#ff1e1e] px-1.5 py-0.5">레플리카</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 py-10 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] text-gray-500">
          <span>DENIM TEARS</span>
          <span className="text-[#ff1e1e]">·</span>
          <span>SP5DER</span>
          <span className="text-[#ff1e1e]">·</span>
          <span>CORTEIZ</span>
          <span className="text-[#ff1e1e]">·</span>
          <span>CHROME HEARTS</span>
        </div>
      </section>

      <footer className="border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <p className="font-black italic mb-4">
              DRIPWAY<span className="text-[#ff1e1e]">™</span>
            </p>
            <p className="text-gray-500">
              HIGH QUALITY REPLICA.
              <br />
              STREET CULTURE. REDEFINED.
            </p>
          </div>
          <div>
            <p className="font-bold mb-3">쇼핑</p>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/shop" className="hover:text-[#ff1e1e]">전체 상품</Link></li>
              <li><Link href="/brands" className="hover:text-[#ff1e1e]">브랜드별</Link></li>
              <li><Link href="/shop?sort=new" className="hover:text-[#ff1e1e]">신상품</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-bold mb-3">고객센터</p>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-[#ff1e1e]">소개</Link></li>
              <li><Link href="/shipping" className="hover:text-[#ff1e1e]">배송 및 교환/반품</Link></li>
              <li><Link href="/track" className="hover:text-[#ff1e1e]">주문 조회</Link></li>
              <li><Link href="/terms" className="hover:text-[#ff1e1e]">이용약관</Link></li>
              <li><Link href="/privacy" className="hover:text-[#ff1e1e]">개인정보처리방침</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-bold mb-3">고객센터 정보</p>
            <p className="text-gray-500 text-xs leading-relaxed">
              대표: 김선재
              <br />
              대표자 전화번호: 010-8690-4635
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}