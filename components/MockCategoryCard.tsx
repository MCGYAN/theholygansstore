'use client';

import Link from 'next/link';

type Props = {
  label: string;
  href: string;
  image?: string;
  index?: number;
};

export default function MockCategoryCard({ label, href, image = '', index = 0 }: Props) {
  const hasImage = Boolean(image?.trim());
  const imageSrc = hasImage ? `${image}${image.includes('?') ? '&' : '?'}v=2` : '';

  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden bg-brand-cream border border-brand-sand rounded-md transition-colors duration-300 hover:border-brand-tan"
    >
      <div className="relative aspect-[4/5] bg-brand-sand boutique-image-zoom overflow-hidden">
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={label}
            className="boutique-img-target absolute inset-0 h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-brand-sand">
            <span className="font-serif text-xl text-brand-rose/35 tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        )}

        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brand-tan/85 via-brand-tan/40 to-transparent px-3 pt-10 pb-3">
          <span className="block font-serif text-base sm:text-lg md:text-xl text-brand-cream tracking-wide leading-snug">
            {label}
          </span>
        </div>
      </div>
    </Link>
  );
}
