'use client';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { useCart } from '@/lib/cart';

export default function Header() {
  const { user, ready } = useAuth();
  const { count } = useCart();

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-2 whitespace-nowrap">
        <Link href="/" className="flex items-center group shrink-0">
          <img
            src="/logo.png"
            alt="DRIPWAY"
            className="h-7 md:h-9 w-auto drop-shadow-[0_0_12px_rgba(229,9,20,0.65)] group-hover:drop-shadow-[0_0_20px_rgba(229,9,20,0.95)] transition"
          />
        </Link>

        <div className="flex items-center gap-2.5 sm:gap-4 md:gap-7 text-[11px] sm:text-xs md:text-sm font-semibold tracking-tight md:tracking-wide">
          <Link href="/" className="hover:text-[#ff1e1e] transition">홈</Link>
          <Link href="/shop" className="hover:text-[#ff1e1e] transition">쇼핑</Link>
          <Link href="/brands" className="hover:text-[#ff1e1e] transition">브랜드</Link>
          <Link href="/about" className="hover:text-[#ff1e1e] transition">소개</Link>
        </div>

        <div className="flex items-center gap-2 md:gap-5 text-[11px] md:text-sm shrink-0">
          <Link href="/search" className="hidden sm:block hover:text-[#ff1e1e] transition" aria-label="검색">
            <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </Link>

          <Link
            href={user ? '/account' : '/login'}
            className="font-semibold hover:text-[#ff1e1e] transition"
          >
            {ready && user ? '마이페이지' : '로그인'}
          </Link>

          <Link href="/cart" className="relative flex items-center hover:text-[#ff1e1e] transition">
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 md:w-8 md:h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 7H6" />
              <circle cx="9.5" cy="20" r="1.3" />
              <circle cx="17.5" cy="20" r="1.3" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#e50914] text-white text-[9px] md:text-[10px] font-bold min-w-[16px] h-[16px] md:min-w-[18px] md:h-[18px] px-1 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}