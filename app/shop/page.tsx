import Link from 'next/link';
import { products, brands, categories } from '@/lib/data';
import WishlistButton from '@/app/components/WishlistButton';
export default function ShopPage({
  searchParams,
}: {
  searchParams: { brand?: string; category?: string; sort?: string };
}) {
  const activeBrand = searchParams.brand;
  const activeCategory = searchParams.category;
  const sort = searchParams.sort;

  let list = products;
  if (activeBrand) list = list.filter((p) => p.brand === activeBrand);
  if (activeCategory) list = list.filter((p) => p.category === activeCategory);
  if (sort === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6 pb-24">
      <div className="grid md:grid-cols-[220px_1fr] gap-12">
        <aside className="space-y-8">
          <div>
            <p className="font-bold mb-3 text-sm">쇼핑하기</p>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/shop"
                  className={!activeBrand && !activeCategory ? 'text-white' : 'hover:text-[#ff1e1e]'}
                >
                  전체 상품
                </Link>
              </li>
              <li>
                <Link href="/shop?sort=price_asc" className="hover:text-[#ff1e1e]">
                  가격 낮은순
                </Link>
              </li>
              <li>
                <Link href="/shop?sort=price_desc" className="hover:text-[#ff1e1e]">
                  가격 높은순
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-bold mb-3 text-sm">브랜드</p>
            <ul className="space-y-2 text-sm text-gray-400">
              {brands.map((b) => (
                <li key={b}>
                  <Link
                    href={`/shop?brand=${encodeURIComponent(b)}`}
                    className={`block px-2 py-1 rounded transition ${
                      activeBrand === b
                        ? 'bg-[#e50914] text-white font-bold'
                        : 'hover:text-[#ff1e1e] hover:bg-white/5'
                    }`}
                  >
                    {b}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-bold mb-3 text-sm">카테고리</p>
            <ul className="space-y-2 text-sm text-gray-400">
              {categories.map((c) => (
                <li key={c}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(c)}`}
                    className={`block px-2 py-1 rounded transition ${
                      activeCategory === c
                        ? 'bg-[#e50914] text-white font-bold'
                        : 'hover:text-[#ff1e1e] hover:bg-white/5'
                    }`}
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div>
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-black">
              {activeBrand ? activeBrand : activeCategory ? activeCategory : '전체 상품'} ({list.length})
            </h1>
            <Link href="/shop" className="text-xs text-gray-500 hover:text-[#ff1e1e]">
              필터 초기화
            </Link>
          </div>

          {list.length === 0 ? (
            <div className="py-24 text-center text-gray-500">
              해당 조건의 상품이 없습니다.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {list.map((p) => (
                <Link key={p.id} href={`/shop/${p.id}`} className="group">
                  <div className="aspect-square bg-neutral-900 mb-3 relative overflow-hidden border border-white/10 rounded-sm card-hover">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                    />
                    <WishlistButton
                      id={p.id}
                      className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-black/50 backdrop-blur text-white/80 hover:text-[#ff1e1e]"
                    />
                  </div>
                  <p className="text-xs text-gray-500">{p.brand}</p>
                  <p className="font-medium text-sm">{p.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="font-bold">₩{p.price.toLocaleString()}</p>
                    <span className="text-[10px] border border-[#ff1e1e]/60 text-[#ff1e1e] px-1.5 py-0.5">
                      레플리카
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}