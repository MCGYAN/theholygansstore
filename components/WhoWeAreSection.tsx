'use client';

import { SITE_NAME, SITE_TAGLINE, LOGO_PATH, BUSINESS_ADDRESS, ABOUT_BODY } from '@/lib/site-brand';
import Image from 'next/image';
import Link from 'next/link';
import AnimatedSection from './AnimatedSection';

export default function WhoWeAreSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">
              Who We Are
            </h2>
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                <strong>{SITE_NAME}</strong> — {ABOUT_BODY}
              </p>
              <p>
                Visit us at {BUSINESS_ADDRESS}, or order online and on WhatsApp for delivery.
              </p>
              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center text-brand-accent font-medium hover:text-brand-plum transition-colors group"
                >
                  <span className="border-b border-transparent group-hover:border-brand-plum transition-colors">Read Our Full Story</span>
                  <i className="ri-arrow-right-line ml-2 transition-transform group-hover:translate-x-1"></i>
                </Link>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="order-1 lg:order-2 relative" delay={200}>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative group bg-brand-cream">
              <Image
                src={LOGO_PATH}
                alt={SITE_NAME}
                fill
                className="object-contain p-8 transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-accent">
                  <i className="ri-medal-line text-xl"></i>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Style &amp; Comfort</p>
                  <p className="text-sm text-gray-500">{SITE_TAGLINE}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
