/**
 * Frontend-only mock catalog — The HolyGans Store sample footwear.
 * Replace with live data once NEXT_PUBLIC_SUPABASE_* env vars are set.
 */

import { isSupabaseConfigured } from '@/lib/supabase';

export function isMockCatalogMode(): boolean {
  return !isSupabaseConfigured();
}

const img = (slug: string) => `/placeholders/${slug}.jpg`;
const categoryImg = (slug: string) => `/categories/${slug}.jpg`;
const productImg = (slug: string) => `/products/${slug}.jpg`;

export const MOCK_SHOP_CATEGORIES = [
  {
    id: 'sneakers',
    label: 'Sneakers',
    href: '/shop?category=sneakers',
    image: categoryImg('sneakers'),
  },
  {
    id: 'classic-shoes',
    label: 'Classic Shoes',
    href: '/shop?category=classic-shoes',
    image: categoryImg('classic-shoes'),
  },
  {
    id: 'sandals',
    label: 'Sandals & Slides',
    href: '/shop?category=sandals',
    image: categoryImg('sandals-slides'),
  },
  {
    id: 'clogs',
    label: 'Clogs & Mules',
    href: '/shop?category=clogs',
    image: categoryImg('clogs-mules'),
  },
] as const;

export type MockCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  parent_id: string | null;
  position: number;
};

export const MOCK_CATEGORIES: MockCategory[] = [
  {
    id: 'cat-sneakers',
    name: 'Sneakers',
    slug: 'sneakers',
    description: 'Make every step count. Everyday sneakers built for comfort and clean style.',
    image_url: categoryImg('sneakers'),
    parent_id: null,
    position: 1,
  },
  {
    id: 'cat-classic-shoes',
    name: 'Classic Shoes',
    slug: 'classic-shoes',
    description: 'Polished pairs for work, events and elevated everyday looks.',
    image_url: categoryImg('classic-shoes'),
    parent_id: null,
    position: 2,
  },
  {
    id: 'cat-sandals',
    name: 'Sandals & Slides',
    slug: 'sandals',
    description: 'Comfort looks good on you. Easy open footwear for warm days and easy moves.',
    image_url: categoryImg('sandals-slides'),
    parent_id: null,
    position: 3,
  },
  {
    id: 'cat-clogs',
    name: 'Clogs & Mules',
    slug: 'clogs',
    description: 'Easy style. Everyday comfort. Slip on, step out.',
    image_url: categoryImg('clogs-mules'),
    parent_id: null,
    position: 4,
  },
];

export type MockProduct = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  compare_at_price?: number;
  category: string;
  categorySlug: string;
  image: string;
  images?: string[];
  tagline?: string;
  rating_avg: number;
  quantity: number;
  moq: number;
  featured?: boolean;
};

const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: 'red-black-high-top-sneakers',
    slug: 'red-black-high-top-sneakers',
    name: 'Red & Black High-Top Sneakers',
    description:
      'Bold red and black high-tops with a clean white midsole. Stand-out style for campus, nights out and everyday flex.',
    price: 450,
    compare_at_price: 520,
    category: 'Sneakers',
    categorySlug: 'sneakers',
    image: productImg('red-black-high-top-sneakers'),
    tagline: 'Make every step count',
    rating_avg: 4.9,
    quantity: 12,
    moq: 1,
    featured: true,
  },
  {
    id: 'mens-brown-leather-brogue-shoes',
    slug: 'mens-brown-leather-brogue-shoes',
    name: "Men's Brown Leather Brogue Shoes",
    description:
      'Polished brown leather brogues with classic wingtip detailing. Sharp enough for events, easy enough for elevated everyday wear.',
    price: 380,
    compare_at_price: 440,
    category: 'Classic Shoes',
    categorySlug: 'classic-shoes',
    image: productImg('brown-leather-brogue-shoes'),
    tagline: 'Look sharp. Feel comfortable',
    rating_avg: 4.8,
    quantity: 10,
    moq: 1,
    featured: true,
  },
  {
    id: 'black-premium-leather-slides',
    slug: 'black-premium-leather-slides',
    name: 'Black Premium Leather Slides',
    description:
      'Black premium leather slides with a textured strap and cushioned footbed. Easy on, easy off — comfort that still looks intentional.',
    price: 260,
    category: 'Sandals & Slides',
    categorySlug: 'sandals',
    image: productImg('black-premium-leather-slides'),
    tagline: 'Comfort looks good on you',
    rating_avg: 4.7,
    quantity: 15,
    moq: 1,
    featured: true,
  },
  {
    id: 'beige-suede-buckle-clogs',
    slug: 'beige-suede-buckle-clogs',
    name: 'Beige Suede Buckle Clogs',
    description:
      'Beige suede clogs with an adjustable buckle strap and soft footbed. Slip-on ease for home, errands and easy weekends.',
    price: 240,
    category: 'Clogs & Mules',
    categorySlug: 'clogs',
    image: productImg('beige-suede-buckle-clogs'),
    tagline: 'Easy style. Everyday comfort',
    rating_avg: 4.6,
    quantity: 11,
    moq: 1,
    featured: true,
  },
  {
    id: 'soft-clog-tan',
    slug: 'soft-clog-tan',
    name: 'Soft Clog, Tan',
    description:
      'Tan clogs with a roomy fit and light sole. Slip-on ease for home, errands and easy weekends.',
    price: 200,
    category: 'Clogs & Mules',
    categorySlug: 'clogs',
    image: productImg('beige-suede-buckle-clogs'),
    tagline: 'Slip on. Step out',
    rating_avg: 4.5,
    quantity: 8,
    moq: 1,
  },
  {
    id: 'avenue-oxford-brown',
    slug: 'avenue-oxford-brown',
    name: 'Avenue Oxford, Brown',
    description:
      'Brown classic lace-ups that dress up jeans and chinos without trying too hard. Comfort for the full day.',
    price: 280,
    category: 'Classic Shoes',
    categorySlug: 'classic-shoes',
    image: productImg('brown-leather-brogue-shoes'),
    tagline: 'Your everyday, upgraded',
    rating_avg: 4.8,
    quantity: 7,
    moq: 1,
  },
  {
    id: 'city-low-black',
    slug: 'city-low-black',
    name: 'City Low, Black',
    description:
      'Minimal black low-tops with a soft collar and grippy sole. Built to look sharp from morning classes to evening plans.',
    price: 340,
    category: 'Sneakers',
    categorySlug: 'sneakers',
    image: productImg('red-black-high-top-sneakers'),
    tagline: "Don't just show up. Step out",
    rating_avg: 4.7,
    quantity: 9,
    moq: 1,
  },
  {
    id: 'coastal-slide-black',
    slug: 'coastal-slide-black',
    name: 'Coastal Slide, Black',
    description:
      'Black slides with a cushioned footbed. Easy comfort for warm days and easy moves.',
    price: 180,
    category: 'Sandals & Slides',
    categorySlug: 'sandals',
    image: productImg('black-premium-leather-slides'),
    tagline: 'Everyday comfort never goes out of style',
    rating_avg: 4.6,
    quantity: 14,
    moq: 1,
  },
];

export const MOCK_FEATURED_PRODUCTS = MOCK_PRODUCTS.filter((p) => p.featured).map((p) => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  category: p.category,
  price: p.price,
  originalPrice: p.compare_at_price,
  image: p.image,
  tagline: p.tagline,
}));

export function getMockCategories(): MockCategory[] {
  return MOCK_CATEGORIES;
}

export function getMockProductBySlug(slug: string): MockProduct | undefined {
  return MOCK_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
}

export type MockShopFilters = {
  search?: string | null;
  category?: string;
  priceMin?: number;
  priceMax?: number;
  minRating?: number;
  sortBy?: string;
  page?: number;
  perPage?: number;
};

export function filterMockProducts(filters: MockShopFilters = {}) {
  const {
    search,
    category = 'all',
    priceMin = 0,
    priceMax = 5000,
    minRating = 0,
    sortBy = 'popular',
    page = 1,
    perPage = 9,
  } = filters;

  let results = [...MOCK_PRODUCTS];

  if (search?.trim()) {
    const q = search.trim().toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tagline?.toLowerCase().includes(q) ?? false)
    );
  }

  if (category !== 'all') {
    if (category === 'new-arrivals') {
      results = results.filter((p) => p.categorySlug === 'new-arrivals');
    } else {
      results = results.filter((p) => p.categorySlug === category);
    }
  } else if (sortBy === 'new' || sortBy === 'newest') {
    results = results.filter((p) => p.categorySlug === 'new-arrivals' || p.featured);
  }

  if (priceMax < 5000) {
    results = results.filter((p) => p.price >= priceMin && p.price <= priceMax);
  }

  if (minRating > 0) {
    results = results.filter((p) => p.rating_avg >= minRating);
  }

  switch (sortBy) {
    case 'price-low':
      results.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      results.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      results.sort((a, b) => b.rating_avg - a.rating_avg);
      break;
    case 'new':
    case 'newest':
      results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      break;
    default:
      results.sort((a, b) => b.rating_avg - a.rating_avg);
      break;
  }

  const total = results.length;
  const from = (page - 1) * perPage;
  const pageItems = results.slice(from, from + perPage);

  return { products: pageItems, total, totalPages: Math.ceil(total / perPage) || 1 };
}

export function mockProductToCard(product: MockProduct) {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    originalPrice: product.compare_at_price,
    image: product.image,
    rating: product.rating_avg,
    reviewCount: 0,
    inStock: product.quantity > 0,
    maxStock: product.quantity,
    moq: product.moq,
    category: product.category,
    hasVariants: false,
    minVariantPrice: undefined,
    colorVariants: [] as { name: string; hex: string }[],
  };
}

export function mockProductToDetail(product: MockProduct) {
  const images = (product.images?.length ? product.images : [product.image]).filter((src) =>
    Boolean(src?.trim())
  );
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    price: product.price,
    compare_at_price: product.compare_at_price,
    images,
    category: product.category,
    rating: product.rating_avg,
    rating_avg: product.rating_avg,
    reviewCount: 0,
    stockCount: product.quantity,
    quantity: product.quantity,
    moq: product.moq,
    colors: [] as string[],
    colorHexMap: {} as Record<string, string>,
    variants: [] as unknown[],
    sizes: [] as string[],
    features: ['Everyday comfort', 'Clean versatile style', 'Order via WhatsApp'],
    featured: ['Everyday comfort', 'Clean versatile style', 'Order via WhatsApp'],
    care: 'Wipe clean with a soft cloth. Air dry away from direct heat. Stuff with paper to keep shape when storing.',
    preorderShipping: null,
  };
}

export function getRelatedMockProducts(product: MockProduct, limit = 4) {
  return MOCK_PRODUCTS.filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .slice(0, limit)
    .map(mockProductToCard);
}
