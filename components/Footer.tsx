'use client';

import {
  SITE_NAME,
  SITE_TAGLINE,
  CONTACT_EMAIL,
  BUSINESS_ADDRESS,
  SOCIAL_INSTAGRAM,
  SOCIAL_FACEBOOK,
  FOOTER_LOGO_PATH,
  SHOP_CATEGORIES,
  WHATSAPP_URL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
} from '@/lib/site-brand';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';

export default function Footer() {
  const { getSetting } = useCMS();

  const siteName = getSetting('site_name') || SITE_NAME;
  const contactEmail = getSetting('contact_email') || CONTACT_EMAIL;
  const contactAddress = getSetting('contact_address') || BUSINESS_ADDRESS;
  const socialInstagram = getSetting('social_instagram') || SOCIAL_INSTAGRAM;
  const socialFacebook = getSetting('social_facebook') || SOCIAL_FACEBOOK;

  const shopLinks = [
    { label: 'Home', href: '/' },
    { label: 'Shop All', href: '/shop' },
    { label: 'Categories', href: '/categories' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const socialLinks = [
    { href: socialInstagram, icon: 'ri-instagram-line', label: 'Instagram' },
    { href: socialFacebook, icon: 'ri-facebook-fill', label: 'Facebook' },
    { href: WHATSAPP_URL, icon: 'ri-whatsapp-line', label: 'WhatsApp' },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="relative mt-10 md:mt-12 bg-brand-tan text-brand-cream border-t border-brand-sand">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Mobile — calm brand layout with real breathing room */}
        <div className="md:hidden pt-10 pb-8 space-y-8">
          <div className="text-center">
            <Link href="/" className="inline-block mb-4">
              <img
                src={FOOTER_LOGO_PATH}
                alt={siteName}
                className="h-20 w-auto max-w-[200px] mx-auto object-contain"
              />
            </Link>
            <p className="font-serif text-base text-brand-gold">{SITE_TAGLINE}</p>
          </div>

          <div className="text-center space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-cream/55">
              Get In Touch
            </p>
            <p className="text-sm text-brand-cream/75 leading-relaxed">{contactAddress}</p>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="inline-flex items-center justify-center gap-2 text-sm text-brand-cream hover:text-brand-gold transition-colors"
            >
              <i className="ri-phone-line text-brand-gold" aria-hidden />
              {CONTACT_PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="block text-sm text-brand-cream/75 hover:text-brand-gold transition-colors"
            >
              {contactEmail}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 text-left">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold mb-3">
                Shop
              </p>
              <ul className="space-y-2.5">
                {shopLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-cream/80 hover:text-brand-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold mb-3">
                Categories
              </p>
              <ul className="space-y-2.5">
                {SHOP_CATEGORIES.map((cat) => (
                  <li key={cat.href}>
                    <Link
                      href={cat.href}
                      className="text-sm text-brand-cream/80 hover:text-brand-gold transition-colors"
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {socialLinks.length > 0 && (
            <div className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold mb-4">
                Follow Us
              </p>
              <div className="flex justify-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-md border border-brand-sand/45 flex items-center justify-center text-brand-cream hover:bg-brand-rose hover:border-brand-rose transition-colors"
                  >
                    <i className={`${social.icon} text-lg`} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Desktop layout */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 pt-14 pb-10">
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <img
                src={FOOTER_LOGO_PATH}
                alt={siteName}
                className="h-48 w-auto max-w-[400px] object-contain object-left"
              />
            </Link>
            <p className="font-serif text-xl text-brand-gold">{SITE_TAGLINE}</p>
            <div className="text-sm text-brand-cream/70 space-y-1">
              <p className="font-medium text-brand-cream">{siteName}</p>
              <p>{contactAddress}</p>
              <p>
                <a href={`mailto:${contactEmail}`} className="hover:text-brand-gold transition-colors">
                  {contactEmail}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-5 text-brand-gold">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-brand-cream/75">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-brand-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-5 text-brand-gold">Follow Us</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-md border border-brand-sand/50 flex items-center justify-center text-brand-cream hover:bg-brand-rose hover:border-brand-rose transition-all"
                >
                  <i className={social.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-brand-gold/15 py-5 md:py-6 md:pt-8 text-center text-xs text-brand-cream/45 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-6">
          <p>
            &copy; {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
