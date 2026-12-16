'use client';
import { useState } from 'react';
import { notFound } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { products } from '@/lib/data';
import { useCart } from '@/lib/cart';
import WishlistButton from '@/app/components/WishlistButton';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  const { add } = useCart();
  const router = useRouter();
  const [size, setSize] = useState<string>('');
  const [active, setActive] = useState(0);

  if (!product) notFound();

  const gallery = product.images.length > 0 ? product.images : [product.image];

  function handleAdd() {
    if (!size) {
      alert('사이즈를 선택해 주세요.');
      return;
    }
    add(product!, size);
    alert('장바구니에 담았습니다.');
  }

  function handleBuyNow() {
    if (!size) {
      alert('사이즈를 선택해 주세요.');
      return;
    }
    const item = {
      id: product!.id,
      name: product!.name,
      size: size,
      qty: 1,
      price: product!.price,
    };
    localStorage.setItem('dripway_buynow', JSON.stringify(item));
    router.push('/checkout?buy=1');
  }

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6 pb-24">
      <nav className="text-xs text-gray-500 mb-8">
        쇼핑 &gt; {product.brand} &gt; {product.name}
      </nav>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="flex gap-4">
          <div className="hidden md:flex flex-col gap-2">
            {gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={'w-16 h-16 overflow-hidden border transition ' + (active === i ? 'border-[#e50914]' : 'border-white/20 hover:border-white/50')}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex-1 aspect-square bg-neutral-900 overflow-hidden">
            <img src={gallery[active]} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-400 mb-1">{product.brand}</p>
          <div className="flex items-start justify-between gap-4 mb-3">
            <h1 className="text-3xl font-black">{product.name}</h1>
            <WishlistButton
              id={product.id}
              className="mt-1 p-2 border border-white/15 rounded-sm text-white/80 hover:text-[#ff1e1e]"
            />
          </div>
          <span className="inline-block text-xs border border-[#ff1e1e]/60 text-[#ff1e1e] px-2 py-0.5 mb-6">레플리카</span>
          <p className="text-2xl font-bold mb-8">₩{product.price.toLocaleString()}</p>

          <div className="mb-6">
            <p className="text-sm mb-2">사이즈</p>
            <div className="flex gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={'border px-4 py-2 text-sm transition ' + (size === s ? 'bg-[#e50914] text-white border-[#e50914]' : 'border-white/30 hover:bg-white hover:text-black')}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleAdd} className="btn-blood w-full py-4 mb-3 rounded-sm">
            장바구니에 담기
          </button>
          <button onClick={handleBuyNow} className="btn-ghost w-full py-4 rounded-sm">
            바로 구매하기
          </button>

          <div className="mt-10 space-y-4 text-sm">
            <details className="border-b border-white/10 pb-4">
              <summary className="cursor-pointer font-medium">상품 상세 정보</summary>
              <p className="mt-3 text-gray-400">{product.description}</p>
              <p className="mt-2 text-gray-400">소재: {product.material}</p>
            </details>
            <details className="border-b border-white/10 pb-4">
              <summary className="cursor-pointer font-medium">사이즈 가이드</summary>
              <p className="mt-3 text-gray-400">
                S: 총장 68 / 어깨 52 / 가슴 110
                <br />
                M: 총장 71 / 어깨 54 / 가슴 116
                <br />
                L: 총장 74 / 어깨 56 / 가슴 122
                <br />
                XL: 총장 77 / 어깨 58 / 가슴 128
              </p>
            </details>
            <details className="border-b border-white/10 pb-4">
              <summary className="cursor-pointer font-medium">배송 및 교환/반품 안내</summary>
              <p className="mt-3 text-gray-400">
                배송비 3,000원 / 5만원 이상 무료배송
                <br />
                교환/반품: 수령 후 7일 이내
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}