'use client';

import {
  SITE_LOCATION_TAGLINE,
  HERO_HEADLINE,
  HERO_SUBHEADLINE,
  HERO_SLIDES,
  HERO_SLIDE_INTERVAL_MS,
  CUSTOMER_REVIEWS,
} from '@/lib/site-brand';
import { MOCK_SHOP_CATEGORIES, MOCK_FEATURED_PRODUCTS } from '@/lib/mock-catalog';
import Link from 'next/link';
import MockCategoryCard from '@/components/MockCategoryCard';
import MockProductCard from '@/components/MockProductCard';
import HeroImageSlider from '@/components/HeroImageSlider';
import AnimatedSection, { AnimatedGrid } from '@/components/AnimatedSection';
import { usePageTitle } from '@/hooks/usePageTitle';

function MobileSectionHeader({ eyebrow, title, href }: { eyebrow: string; title: string; href?: string }) {
  return (
    <div className="lg:hidden mb-6">
      <span className="block text-[10px] font-semibold tracking-[0.26em] uppercase text-brand-rose mb-2">
        {eyebrow}
      </span>
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-serif text-[1.75rem] leading-tight text-brand-plum">{title}</h2>
        {href && (
          <Link
            href={href}
            className="shrink-0 pb-1 text-xs font-semibold tracking-wide text-brand-plum/55 active:text-brand-plum"
          >
            See all
          </Link>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  usePageTitle('');

  return (
    <main className="min-h-screen bg-brand-cream">
      {/* Hero — portrait on mobile, 16:9 on desktop */}
      <section className="relative w-full aspect-[4/5] max-h-[82svh] flex items-start overflow-hidden sm:aspect-[16/9] sm:max-h-none sm:items-end lg:items-center">
        <HeroImageSlider slides={HERO_SLIDES} fullBleed intervalMs={HERO_SLIDE_INTERVAL_MS} />
        <div className="absolute inset-0 z-[2] pointer-events-none bg-brand-tan/10" aria-hidden />
        <div
          className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-r from-brand-tan/70 via-brand-tan/30 to-transparent"
          aria-hidden
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-7 pb-10 sm:pt-8 sm:pb-16 lg:pt-12 lg:pb-16">
          <AnimatedSection className="max-w-[16.5rem] sm:max-w-xl text-left">
            <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-brand-cream mb-3 sm:mb-4">
              {SITE_LOCATION_TAGLINE}
            </p>
            <h1 className="font-serif text-[1.85rem] leading-[1.1] sm:text-4xl md:text-5xl lg:text-6xl text-brand-cream mb-3 sm:mb-5">
              {HERO_HEADLINE}
            </h1>
            <p className="text-brand-cream/90 text-sm sm:text-base md:text-lg max-w-[15rem] sm:max-w-md mb-6 sm:mb-8 leading-relaxed font-light">
              {HERO_SUBHEADLINE}
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 min-h-[46px] sm:min-h-[50px] bg-brand-rose text-brand-cream rounded-md font-semibold text-sm tracking-wide transition-colors duration-300 hover:bg-brand-cream hover:text-brand-plum active:opacity-90"
            >
              Shop Now <i className="ri-arrow-right-line" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Shop by Category */}
      <section id="shop-by-category" className="pt-12 pb-10 sm:py-16 md:py-24 bg-brand-cream scroll-mt-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <MobileSectionHeader eyebrow="Explore" title="Shop By Category" href="/categories" />
          <AnimatedSection className="hidden lg:block text-center mb-16">
            <span className="boutique-section-eyebrow">Explore</span>
            <h2 className="boutique-section-title mb-3">Shop By Category</h2>
            <p className="text-brand-plum/70 max-w-xl mx-auto text-base">
              Sneakers, classic shoes, sandals & slides, and clogs & mules — find your fit fast.
            </p>
          </AnimatedSection>
          <AnimatedGrid className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6" itemClassName="">
            {MOCK_SHOP_CATEGORIES.map((cat, i) => (
              <MockCategoryCard
                key={cat.id}
                label={cat.label}
                href={cat.href}
                image={cat.image}
                index={i}
              />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured-products" className="pt-12 pb-10 sm:py-16 md:py-24 bg-brand-sand/25 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <MobileSectionHeader eyebrow="Best Sellers" title="Featured Products" href="/shop" />
          <AnimatedSection className="hidden lg:block text-center mb-16">
            <span className="boutique-section-eyebrow">Best Sellers</span>
            <h2 className="boutique-section-title mb-3">Featured Products</h2>
            <p className="text-brand-plum/70 max-w-xl mx-auto text-base">
              The pairs everyone loves — look sharp, feel comfortable, own every step.
            </p>
          </AnimatedSection>
          <AnimatedGrid className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-8" itemClassName="">
            {MOCK_FEATURED_PRODUCTS.slice(0, 4).map((product) => (
              <MockProductCard
                key={product.id}
                slug={product.slug}
                name={product.name}
                category={product.category}
                price={product.price}
                originalPrice={'originalPrice' in product ? product.originalPrice : undefined}
                image={product.image}
                tagline={product.tagline}
              />
            ))}
          </AnimatedGrid>
          <div className="hidden lg:block text-center mt-12">
            <Link href="/shop" className="boutique-btn-secondary">
              View all products
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="pt-12 pb-14 sm:py-16 md:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <MobileSectionHeader eyebrow="Reviews" title="What Customers Say" />
          <AnimatedSection className="hidden lg:block text-center mb-16">
            <span className="boutique-section-eyebrow">Reviews</span>
            <h2 className="font-serif text-5xl text-brand-plum mb-3 leading-snug">
              What Our Customers Say
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {CUSTOMER_REVIEWS.map((review, i) => (
              <div
                key={i}
                className="rounded-md bg-brand-sand/40 border border-brand-sand p-5 sm:p-6 lg:p-8"
              >
                <div className="flex gap-0.5 mb-3">
                  {[...Array(review.rating)].map((_, j) => (
                    <i key={j} className="ri-star-fill text-sm text-brand-rose" />
                  ))}
                </div>
                <p className="text-brand-plum text-sm md:text-base leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
