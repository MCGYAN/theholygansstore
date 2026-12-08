'use client';

import Link from 'next/link';
import Image from 'next/image';

type Props = {
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image?: string;
  tagline?: string;
  href?: string;
  slug?: string;
};

export default function MockProductCard({
  name,
  category,
  price,
  originalPrice,
  image = '',
  tagline,
  href,
  slug,
}: Props) {
  const hasImage = Boolean(image?.trim());
  const productHref = href || (slug ? `/product/${slug}` : '/shop');
  const onSale = originalPrice != null && originalPrice > price;
  const formatPrice = (val: number) => `GH\u20B5${val.toFixed(2)}`;

  return (
    <article className="group flex flex-col h-full">
      <Link
        href={productHref}
        className="relative block aspect-[4/5] rounded-md overflow-hidden bg-brand-sand border border-brand-sand mb-3 transition-colors duration-300 boutique-image-zoom group-hover:border-brand-tan"
      >
        {hasImage ? (
          <Image
            src={image}
            alt={name}
            fill
            className="boutique-img-target object-cover object-center"
            sizes="(max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-brand-sand">
            <span className="text-[10px] uppercase tracking-[0.18em] text-brand-plum/40">Soon</span>
          </div>
        )}

        {onSale && (
          <span className="absolute top-2.5 left-2.5 z-[2] px-2 py-1 rounded-md text-[9px] font-bold uppercase tracking-[0.12em] bg-brand-rose text-brand-cream">
            -{Math.round((1 - price / originalPrice!) * 100)}%
          </span>
        )}

        <div className="hidden md:block absolute bottom-0 inset-x-0 z-[2] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="block w-full text-center py-2.5 bg-brand-rose text-brand-cream text-[10px] font-semibold uppercase tracking-[0.18em]">
            Shop now
          </span>
        </div>
      </Link>

      <div className="flex flex-col flex-grow min-w-0 px-0.5">
        <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-plum/50 mb-1">
          {category}
        </p>
        <Link href={productHref} className="block">
          <h3 className="font-serif text-[0.95rem] sm:text-lg md:text-xl leading-snug text-brand-plum transition-colors duration-300 group-hover:text-brand-rose line-clamp-2">
            {name}
          </h3>
        </Link>
        {tagline && (
          <p className="hidden lg:block text-[11px] text-brand-plum/55 mt-1.5 mb-2 leading-relaxed line-clamp-2">
            {tagline}
          </p>
        )}
        <div className="flex items-baseline gap-2 mt-2">
          <span className="font-semibold text-sm sm:text-base text-brand-plum tracking-tight">
            {formatPrice(price)}
          </span>
          {onSale && (
            <span className="text-xs text-brand-plum/40 line-through">{formatPrice(originalPrice!)}</span>
          )}
        </div>
      </div>
    </article>
  );
}
