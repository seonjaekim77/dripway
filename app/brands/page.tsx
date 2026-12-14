import Link from 'next/link';
import { brands } from '@/lib/data';

export default function BrandsPage() {
  return (
    <div className="pt-24 max-w-4xl mx-auto px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-4">BRANDS</p>
      <h1 className="text-4xl font-black italic mb-10">브랜드</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {brands.map((b) => (
          <Link
            key={b}
            href={`/shop?brand=${encodeURIComponent(b)}`}
            className="border border-white/10 p-6 hover:border-[#e50914] hover:bg-white/5 transition"
          >
            <p className="text-xl font-bold">{b}</p>
            <p className="text-xs text-gray-500 mt-1">해당 브랜드 상품 보기 →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}