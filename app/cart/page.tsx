'use client';
import Link from 'next/link';
import { useCart } from '@/lib/cart';

export default function CartPage() {
  const { items, changeQty, remove, total } = useCart();

  return (
    <div className="pt-24 max-w-4xl mx-auto px-6 pb-24">
      <h1 className="text-3xl font-black mb-8">장바구니 ({items.length})</h1>

      {items.length === 0 ? (
        <div className="py-24 text-center text-gray-500">
          장바구니가 비어 있습니다.
          <div className="mt-6">
            <Link href="/shop" className="inline-block bg-white text-black font-bold px-6 py-3">
              쇼핑하러 가기 →
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="flex gap-4 border-b border-white/10 pb-4">
                <img src={item.image} alt="" className="w-24 h-24 object-cover bg-neutral-900" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500">{item.brand}</p>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-400 mt-1">사이즈: {item.size}</p>
                  <p className="font-bold mt-2">₩{item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => changeQty(item.id, item.size, -1)}
                    className="border border-white/30 w-8 h-8 hover:bg-white hover:text-black transition"
                  >
                    -
                  </button>
                  <span className="w-6 text-center">{item.qty}</span>
                  <button
                    onClick={() => changeQty(item.id, item.size, 1)}
                    className="border border-white/30 w-8 h-8 hover:bg-white hover:text-black transition"
                  >
                    +
                  </button>
                  <button
                    onClick={() => remove(item.id, item.size)}
                    className="ml-2 text-gray-500 hover:text-red-400 text-sm"
                  >
                    삭제
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-400">총 상품 금액</p>
            <p className="text-2xl font-black">₩{total.toLocaleString()}</p>
          </div>
          <Link href="/checkout" className="block w-full bg-white text-black font-bold py-4 text-center hover:bg-gray-200 transition">
            주문하기 →
          </Link>
        </>
      )}
    </div>
  );
}