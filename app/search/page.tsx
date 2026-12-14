import Link from 'next/link';
import { products } from '@/lib/data';

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = (searchParams.q ?? '').trim().toLowerCase();
  const list = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-gray-500 mb-4">SEARCH</p>
      <h1 className="text-4xl font-black italic mb-8">검색</h1>

      <form action="/search" className="flex gap-2 mb-12">
        <input
          name="q"
          defaultValue={searchParams.q ?? ''}
          placeholder="브랜드, 상품명, 카테고리 검색..."
          className="flex-1 bg-neutral-950 border border-white/15 px-4 py-3 text-sm outline-none focus:border-[#e50914]"
        />
        <button type="submit" className="btn-blood px-6 py-3 text-sm rounded-sm">
          검색
        </button>
      </form>

      {q && (
        <p className="text-sm text-gray-400 mb-6">
          <span className="text-[#ff1e1e]">&ldquo;{searchParams.q}&rdquo;</span> 검색 결과 ({list.length})
        </p>
      )}

      {!q ? (
        <p className="text-gray-500">검색어를 입력해 주세요.</p>
      ) : list.length === 0 ? (
        <p className="text-gray-500">검색 결과가 없습니다.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {list.map((p) => (
            <Link key={p.id} href={`/shop/${p.id}`} className="group">
              <div className="aspect-square bg-neutral-900 mb-3 overflow-hidden border border-white/10 rounded-sm card-hover">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
              </div>
              <p className="text-xs text-gray-500">{p.brand}</p>
              <p className="font-medium text-sm">{p.name}</p>
              <div className="flex items-center justify-between mt-1">
                <p className="font-bold">₩{p.price.toLocaleString()}</p>
                <span className="text-[10px] border border-[#ff1e1e]/60 text-[#ff1e1e] px-1.5 py-0.5">레플리카</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}