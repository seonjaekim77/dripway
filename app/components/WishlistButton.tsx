'use client';
import { useWishlist } from '@/lib/wishlist';

export default function WishlistButton({
  id,
  className = '',
}: {
  id: string;
  className?: string;
}) {
  const { has, toggle } = useWishlist();
  const active = has(id);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
      aria-label={active ? '찜 해제' : '찜하기'}
      className={className}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5"
        fill={active ? '#e50914' : 'none'}
        stroke={active ? '#e50914' : 'currentColor'}
        strokeWidth="1.8"
      >
        <path d="M12 21s-6.716-4.35-9.193-6.83C.83 12.19.83 8.81 2.807 6.83 4.784 4.85 8.11 4.85 10.087 6.83L12 8.743l1.913-1.913c1.977-1.98 5.303-1.98 7.28 0 1.977 1.98 1.977 5.36 0 7.34C18.716 16.65 12 21 12 21z" />
      </svg>
    </button>
  );
}