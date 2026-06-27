import type { ColorVariant, Product } from '~/types/product'

const colorMap: Record<string, { name: string, class: string }> = {
  black: { name: 'Black', class: 'bg-black' },
  white: { name: 'White', class: 'bg-white border border-black/10 dark:border-white/10' },
  blue: { name: 'Blue', class: 'bg-blue-500' },
  red: { name: 'Red', class: 'bg-red-500' },
  green: { name: 'Green', class: 'bg-green-500' },
  orange: { name: 'Orange', class: 'bg-orange-500' },
  gray: { name: 'Gray', class: 'bg-gray-400' },
  beige: { name: 'Beige', class: 'bg-amber-100 border border-black/10 dark:border-white/10' },
  pink: { name: 'Pink', class: 'bg-pink-500' },
  purple: { name: 'Purple', class: 'bg-purple-500' },
  yellow: { name: 'Yellow', class: 'bg-yellow-400' }
}

// Deterministic mock stock per color so numbers don't shift between renders
const stockFor = (value: string, seed: number): number => {
  const hash = [...value].reduce((acc, ch) => acc + ch.charCodeAt(0), 0) + seed
  return (hash % 15) + 1 
}

const buildColors = (values: string[], seed: number): ColorVariant[] =>
  values.map(value => ({
    value,
    name: colorMap[value]?.name ?? value,
    class: colorMap[value]?.class ?? 'bg-gray-300',
    stock: stockFor(value, seed)
  }))

export const products: Product[] = [
  {
    id: 1,
    name: 'T-Shirt With Tape Details',
    image: '/image/newArrivals/Tshirt.png',
    category: 't-shirts',
    price: 120,
    originalPrice: 160,
    discount: 25,
    colors: buildColors(['black', 'white', 'blue'], 1),
    sizes: ['xs', 's', 'm', 'l', 'xl'],
    style: 'casual',
    rating: 4.5,
    reviewCount: 128,
    salesCount: 230,
    createdAt: '2024-03-10',
    description: 'A modern t-shirt with stylish tape details on the sleeves.'
  },
  {
    id: 2,
    name: 'Skinny Fit Jeans',
    image: '/image/newArrivals/skinnyJean.png',
    category: 'jeans',
    price: 240,
    originalPrice: 260,
    discount: 20,
    colors: buildColors(['blue', 'black'], 2),
    sizes: ['s', 'm', 'l', 'xl'],
    style: 'casual',
    rating: 4.8,
    reviewCount: 95,
    salesCount: 180,
    createdAt: '2024-03-08',
    description: 'Classic skinny fit jeans with a comfortable stretch fabric.'
  },
  {
    id: 3,
    name: 'Checkered Shirt',
    image: '/image/newArrivals/checkeredShirt.png',
    category: 'shirts',
    price: 180,
    colors: buildColors(['red', 'blue', 'green'], 3),
    sizes: ['s', 'm', 'l', 'xl', 'xxl'],
    style: 'casual',
    rating: 4.2,
    reviewCount: 67,
    salesCount: 140,
    createdAt: '2024-03-05',
    description: 'A timeless checkered shirt suitable for casual outings.'
  },
  {
    id: 4,
    name: 'Sleeve Striped T-Shirt',
    image: '/image/newArrivals/sleeveTShirt.png',
    category: 't-shirts',
    price: 130,
    originalPrice: 160,
    discount: 19,
    colors: buildColors(['white', 'orange', 'black'], 4),
    sizes: ['xs', 's', 'm', 'l'],
    style: 'casual',
    rating: 4.7,
    reviewCount: 210,
    salesCount: 310,
    createdAt: '2024-03-01',
    description: 'Stylish striped t-shirt with contrast sleeve details.'
  },
  {
    id: 5,
    name: 'Courage Graphic T-Shirt',
    image: '/image/topSellings/courageGraphicTshirt.png',
    category: 't-shirts',
    price: 145,
    colors: buildColors(['white', 'black'], 5),
    sizes: ['xs', 's', 'm', 'l', 'xl'],
    style: 'casual',
    rating: 4.6,
    reviewCount: 305,
    salesCount: 520,
    createdAt: '2024-01-15',
    description: 'Bold graphic tee with an inspiring courage print.'
  },
  {
    id: 6,
    name: 'Faded Skinny Jeans',
    image: '/image/topSellings/fadedSkinnyJeans.png',
    category: 'jeans',
    price: 210,
    originalPrice: 250,
    discount: 16,
    colors: buildColors(['blue', 'gray'], 6),
    sizes: ['s', 'm', 'l', 'xl', 'xxl'],
    style: 'casual',
    rating: 4.4,
    reviewCount: 188,
    salesCount: 480,
    createdAt: '2024-01-10',
    description: 'Faded finish skinny jeans for a vintage casual look.'
  },
  {
    id: 7,
    name: 'Loose Fit Bermuda Shorts',
    image: '/image/topSellings/looseFitBermudaShorts.png',
    category: 'shorts',
    price: 80,
    colors: buildColors(['beige', 'black', 'green'], 7),
    sizes: ['s', 'm', 'l', 'xl'],
    style: 'casual',
    rating: 4.3,
    reviewCount: 143,
    salesCount: 390,
    createdAt: '2024-01-20',
    description: 'Comfortable loose fit bermuda shorts for warm days.'
  },
  {
    id: 8,
    name: 'Vertical Striped Shirt',
    image: '/image/topSellings/verticalStripedShirt.png',
    category: 'shirts',
    price: 160,
    originalPrice: 200,
    discount: 20,
    colors: buildColors(['white', 'blue', 'pink'], 8),
    sizes: ['s', 'm', 'l', 'xl', 'xxl'],
    style: 'formal',
    rating: 4.5,
    reviewCount: 97,
    salesCount: 410,
    createdAt: '2024-01-25',
    description: 'Classic vertical striped shirt perfect for office or smart casual.'
  }
]