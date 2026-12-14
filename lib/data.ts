export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: string;
  sizes: string[];
  image: string;
  images: string[];
  isReplica: boolean;
  description: string;
  material: string;
}

export const products: Product[] = [
  {
    id: 'dt-cotton-hood-black',
    name: '데님 티어스 코튼 리스 후드 (블랙)',
    brand: 'Denim Tears',
    price: 140000,
    category: '후드',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/products/dt-hood-black-1.jpg',
    images: [
      '/images/products/dt-hood-black-1.jpg',
      '/images/products/dt-hood-black-2.jpg',
      '/images/products/dt-hood-black-3.jpg',
      '/images/products/dt-hood-black-4.jpg',
      '/images/products/dt-hood-black-5.jpg',
      '/images/products/dt-hood-black-6.jpg',
      '/images/products/dt-hood-black-7.jpg',
    ],
    isReplica: true,
    description: 'Denim Tears 코튼 리스 그래픽 후드. 헤비웨이트 코튼, 오버사이즈 핏.',
    material: '100% Cotton, 480g heavyweight fleece',
  },
  {
    id: 'dt-cotton-hood-grey',
    name: '데님 티어스 코튼 리스 후드 (그레이)',
    brand: 'Denim Tears',
    price: 140000,
    category: '후드',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/products/dt-hood-grey-1.jpg',
    images: [
      '/images/products/dt-hood-grey-1.jpg',
      '/images/products/dt-hood-grey-2.jpg',
      '/images/products/dt-hood-grey-3.jpg',
      '/images/products/dt-hood-grey-4.jpg',
      '/images/products/dt-hood-grey-5.jpg',
      '/images/products/dt-hood-grey-6.jpg',
      '/images/products/dt-hood-grey-7.jpg',
    ],
    isReplica: true,
    description: 'Denim Tears 코튼 리스 그래픽 후드. 그레이 컬러웨이. 헤비웨이트 코튼, 오버사이즈 핏.',
    material: '100% Cotton, 480g heavyweight fleece',
  },
];

export const brands = ['Denim Tears', 'SP5DER', 'Corteiz', 'Chrome Hearts', '기타 브랜드'];
export const categories = ['후드', '티셔츠', '팬츠', '아우터', '액세서리'];