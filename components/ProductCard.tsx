'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';
import LazyImage from './LazyImage';
import { useCart } from '@/context/CartContext';

const COLOR_MAP: Record<string, string> = {
  black: '#1E1E1E', white: '#F5F0E6', red: '#C45F26', blue: '#9B7655',
  navy: '#9B7655', green: '#9B7655', yellow: '#D96B2B', orange: '#D96B2B',
  pink: '#D96B2B', purple: '#9B7655', brown: '#9B7655', beige: '#D8C9B5',
  grey: '#9B7655', gray: '#9B7655', cream: '#F5F0E6', teal: '#9B7655',
  maroon: '#9B7655', coral: '#D96B2B', burgundy: '#9B7655', olive: '#9B7655',
  tan: '#9B7655', khaki: '#D8C9B5', charcoal: '#9B7655', ivory: '#F5F0E6',
  gold: '#D96B2B', silver: '#D8C9B5', rose: '#D96B2B', lavender: '#D8C9B5',
  mint: '#D8C9B5', peach: '#D8C9B5', wine: '#9B7655', denim: '#9B7655',
  nude: '#D8C9B5', camel: '#9B7655', sage: '#D8C9B5', rust: '#D96B2B',
  mustard: '#D96B2B', plum: '#9B7655', lilac: '#D8C9B5', stone: '#D8C9B5',
  sand: '#D8C9B5', taupe: '#9B7655', mauve: '#D8C9B5', sky: '#D8C9B5',
  forest: '#9B7655', cobalt: '#9B7655', emerald: '#9B7655', scarlet: '#D96B2B',
  aqua: '#D8C9B5', turquoise: '#D8C9B5', indigo: '#9B7655', crimson: '#D96B2B',
  magenta: '#D96B2B', cyan: '#D8C9B5', chocolate: '#9B7655', coffee: '#9B7655',
};

export function getColorHex(colorName: string): string | null {
  const lower = colorName.toLowerCase().trim();
  if (COLOR_MAP[lower]) return COLOR_MAP[lower];
  for (const [key, val] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key)) return val;
  }
  return null;
}

export interface ColorVariant {
  name: string;
  hex: string;
}

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  badge?: string;
  inStock?: boolean;
  maxStock?: number;
  moq?: number;
  hasVariants?: boolean;
  minVariantPrice?: number;
  colorVariants?: ColorVariant[];
}

export default function ProductCard({
  id,
  slug,
  name,
  price,
  originalPrice,
  image,
  badge,
  inStock = true,
  maxStock = 50,
  moq = 1,
  hasVariants = false,
  minVariantPrice,
  colorVariants = [],
}: ProductCardProps) {
  const { addToCart } = useCart();
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const displayPrice = hasVariants && minVariantPrice ? minVariantPrice : price;
  const discount = originalPrice ? Math.round((1 - displayPrice / originalPrice) * 100) : 0;
  const MAX_SWATCHES = 5;

  const formatPrice = (val: number) => `GH\u20B5${val.toFixed(2)}`;
  const renderNameWithPlainAmpersand = (text: string) =>
    text.split('&').map((part, index, arr) => (
      <Fragment key={`${part}-${index}`}>
        {part}
        {index < arr.length - 1 && <span className="font-sans not-italic">&amp;</span>}
      </Fragment>
    ));

  return (
    <article className="group h-full flex flex-col boutique-card-hover">
      <Link
        href={`/product/${slug}`}
        className="relative block aspect-[3/4] overflow-hidden rounded-md mb-4 border border-brand-sand bg-brand-sand boutique-image-zoom group-hover:border-brand-tan transition-colors"
      >
        <LazyImage
          src={image}
          alt={name}
          className="boutique-img-target w-full h-full object-cover object-top"
        />

        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {badge && (
            <span className="bg-brand-cream text-brand-plum border border-brand-sand text-[10px] uppercase tracking-[0.18em] font-bold px-3 py-1.5 rounded-md">
              {badge}
            </span>
          )}
          {discount > 0 && (
            <span className="bg-brand-rose text-brand-cream text-[10px] uppercase tracking-[0.18em] font-bold px-3 py-1.5 rounded-md">
              -{discount}%
            </span>
          )}
        </div>

        {!inStock && (
          <div className="absolute inset-0 bg-brand-cream/80 flex items-center justify-center">
            <span className="bg-brand-tan text-brand-cream px-5 py-2 rounded-md text-xs font-semibold tracking-wide uppercase">
              Sold out
            </span>
          </div>
        )}

        {inStock && (
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden lg:block">
            {hasVariants ? (
              <span className="w-full bg-brand-tan text-brand-cream py-3 font-semibold text-sm flex items-center justify-center gap-2">
                <i className="ri-sparkling-2-line" />
                View options
              </span>
            ) : (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  addToCart({ id, name, price, image, quantity: moq, slug, maxStock, moq });
                }}
                className="w-full bg-brand-rose text-brand-cream hover:bg-brand-tan py-3 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <i className="ri-shopping-bag-3-line" />
                {moq > 1 ? `Add ${moq}` : 'Quick add'}
              </button>
            )}
          </div>
        )}
      </Link>

      <div className="flex flex-col flex-grow px-0.5">
        <Link href={`/product/${slug}`}>
          <h3 className="font-serif text-xl md:text-[1.35rem] leading-snug text-brand-plum mb-1.5 group-hover:text-brand-rose transition-colors duration-300 line-clamp-2">
            {renderNameWithPlainAmpersand(name)}
          </h3>
        </Link>

        {colorVariants.length > 0 && (
          <div className="flex items-center gap-1.5 mb-2.5">
            {colorVariants.slice(0, MAX_SWATCHES).map((color) => (
              <button
                key={color.name}
                title={color.name}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveColor(activeColor === color.name ? null : color.name);
                }}
                className={`w-4 h-4 rounded-full border transition-all duration-200 flex-shrink-0 ${
                  activeColor === color.name
                    ? 'ring-2 ring-offset-1 ring-brand-rose scale-110'
                    : 'hover:scale-110'
                } ${color.hex === '#FFFFFF' ? 'border-brand-rose/30' : 'border-transparent'}`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
            {colorVariants.length > MAX_SWATCHES && (
              <span className="text-xs text-brand-plum/50 ml-0.5">+{colorVariants.length - MAX_SWATCHES}</span>
            )}
          </div>
        )}

        <div className="flex items-baseline gap-2 mb-2">
          {hasVariants && minVariantPrice ? (
            <span className="font-semibold text-brand-plum tracking-tight">From {formatPrice(minVariantPrice)}</span>
          ) : (
            <span className="font-semibold text-brand-plum tracking-tight">{formatPrice(price)}</span>
          )}
          {originalPrice && (
            <span className="text-sm text-brand-plum/45 line-through">{formatPrice(originalPrice)}</span>
          )}
        </div>

        <div className="mt-auto pt-1 lg:hidden">
          {hasVariants ? (
            <Link
              href={`/product/${slug}`}
              className="w-full border border-brand-rose/25 text-brand-plum py-2.5 rounded-full text-sm font-semibold hover:bg-brand-latte/50 transition-colors flex items-center justify-center gap-1"
            >
              View options
            </Link>
          ) : (
            <button
              onClick={() => addToCart({ id, name, price, image, quantity: moq, slug, maxStock, moq })}
              disabled={!inStock}
              className="w-full bg-brand-plum text-brand-cream py-2.5 rounded-full text-sm font-semibold hover:bg-brand-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {moq > 1 ? `Add ${moq}` : 'Add to bag'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
