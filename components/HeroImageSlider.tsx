'use client';

import { useEffect, useState } from 'react';

const INTERVAL_MS = 2000;

type Slide = { src: string; mobileSrc?: string; alt: string };

type Props = {
  slides: readonly Slide[];
  /** Full-bleed background for homepage hero */
  fullBleed?: boolean;
  intervalMs?: number;
};

export default function HeroImageSlider({
  slides,
  fullBleed = false,
  intervalMs = INTERVAL_MS,
}: Props) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [slides.length, intervalMs]);

  if (fullBleed) {
    return (
      <>
        <div className="absolute inset-0 z-0 overflow-hidden bg-brand-rose">
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                i === active ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden={i !== active}
            >
              <picture>
                {slide.mobileSrc ? (
                  <source media="(max-width: 639px)" srcSet={slide.mobileSrc} />
                ) : null}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="absolute inset-0 h-full w-full object-cover object-[88%_40%] sm:object-center"
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                />
              </picture>
            </div>
          ))}
        </div>

        {slides.length > 1 && (
          <div className="absolute bottom-3 right-4 z-[6] flex justify-end pointer-events-none sm:bottom-5 sm:left-0 sm:right-0 sm:justify-center">
            <div className="flex gap-2 pointer-events-auto">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === active}
                  onClick={() => setActive(i)}
                  className={`h-1 rounded-sm transition-all duration-300 ${
                    i === active ? 'w-7 sm:w-8 bg-brand-cream' : 'w-2 bg-brand-cream/40'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="relative aspect-[4/5] rounded-md overflow-hidden bg-brand-sand border border-brand-sand">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === active ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          aria-hidden={i !== active}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.src}
            alt={slide.alt}
            className="absolute inset-0 h-full w-full object-cover object-top"
            fetchPriority={i === 0 ? 'high' : 'auto'}
          />
        </div>
      ))}
      {slides.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 z-30 flex justify-center">
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-sm transition-all duration-300 ${
                  i === active ? 'w-6 md:w-8 bg-brand-rose' : 'w-1.5 bg-brand-rose/30'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
