/**
 * The HolyGans Store — brand identity & site copy
 * Positioning: modern men's footwear and lifestyle retail.
 */

export const SITE_NAME = 'The HolyGans Store';
export const SITE_SHORT_NAME = 'HolyGans';
export const SITE_DESCRIPTION =
  'Modern men\'s footwear and lifestyle retail. From everyday sneakers to effortless casual footwear, find the right pair for every version of you.';
export const SITE_TAGLINE = 'Step Out. Stand Apart.';
export const SITE_HERO_TAGLINE = 'Your style starts from the ground up.';
export const SITE_LOCATION_TAGLINE = "Men's Footwear & Lifestyle";

export const HERO_HEADLINE = 'Walk In. Own The Room.';
export const HERO_SUBHEADLINE = 'The right pair changes how you show up.';

export const SITE_URL = 'https://yourdomain.com';
export const CONTACT_EMAIL = 'hello@yourdomain.com';
export const CONTACT_PHONE = '0000000000';
export const CONTACT_PHONE_DISPLAY = '000 000 0000';
export const CONTACT_PHONE_SECONDARY = '';
export const CONTACT_PHONE_SECONDARY_DISPLAY = '';
export const WHATSAPP_URL = 'https://wa.me/000000000000';
export const BUSINESS_ADDRESS = 'YOUR_STREET_ADDRESS, YOUR_CITY';
export const BUSINESS_CITY = 'YOUR_CITY';
export const BUSINESS_COUNTRY = 'Ghana';

export const LOGO_VERSION = '4';
export const LOGO_PATH = `/logo.png?v=${LOGO_VERSION}`;
/** Header uses the white wordmark on the leather-tan bar */
export const HEADER_LOGO_PATH = `/logo-header-light.png?v=${LOGO_VERSION}`;
export const HEADER_LOGO_LIGHT_PATH = `/logo-header-light.png?v=${LOGO_VERSION}`;
export const FOOTER_LOGO_PATH = `/logo-footer.png?v=${LOGO_VERSION}`;

export function resolveSiteLogo(cmsValue?: string | null): string {
  const v = (cmsValue ?? '').trim().toLowerCase();
  if (!v) return LOGO_PATH;
  return LOGO_PATH;
}

export const OG_IMAGE_PATH = '/og-image.png';
export const HERO_IMAGE_VERSION = '6';
export const HERO_IMAGE_PATH = `/hero/slide-01.jpg?v=${HERO_IMAGE_VERSION}`;
/** Hero autoplay interval in milliseconds */
export const HERO_SLIDE_INTERVAL_MS = 2000;

export const HERO_SLIDES = [
  {
    src: `/hero/slide-01.jpg?v=${HERO_IMAGE_VERSION}`,
    mobileSrc: `/hero/mobile-01.jpg?v=${HERO_IMAGE_VERSION}`,
    alt: 'Black and red sneakers — The HolyGans Store',
  },
  {
    src: `/hero/slide-02.jpg?v=${HERO_IMAGE_VERSION}`,
    mobileSrc: `/hero/mobile-02.jpg?v=${HERO_IMAGE_VERSION}`,
    alt: 'Sand beige clogs — The HolyGans Store',
  },
  {
    src: `/hero/slide-03.jpg?v=${HERO_IMAGE_VERSION}`,
    mobileSrc: `/hero/mobile-03.jpg?v=${HERO_IMAGE_VERSION}`,
    alt: 'Black slide sandals — The HolyGans Store',
  },
  {
    src: `/hero/slide-04.jpg?v=${HERO_IMAGE_VERSION}`,
    mobileSrc: `/hero/mobile-04.jpg?v=${HERO_IMAGE_VERSION}`,
    alt: 'Brown leather shoes — The HolyGans Store',
  },
] as const;

export const SOCIAL_INSTAGRAM = '';
export const SOCIAL_FACEBOOK = '';
export const SOCIAL_TIKTOK = '';
export const SOCIAL_SNAPCHAT = '';

export const DEFAULT_PRODUCT_BRAND = 'The HolyGans Store';
export const CATALOG_PDF_PREFIX = 'holygans-catalog';

export const SHOP_CATEGORIES = [
  { label: 'Sneakers', href: '/shop?category=sneakers' },
  { label: 'Classic Shoes', href: '/shop?category=classic-shoes' },
  { label: 'Sandals & Slides', href: '/shop?category=sandals' },
  { label: 'Clogs & Mules', href: '/shop?category=clogs' },
] as const;

export const CUSTOMER_REVIEWS = [
  {
    text: 'Clean look, solid comfort. Wore them all day and still felt good. This is how everyday footwear should feel.',
    rating: 5,
  },
  {
    text: 'Ordered on WhatsApp and got exactly what I expected. Fit was right, style was sharp.',
    rating: 5,
  },
  {
    text: 'Good shoes. Better presence. People noticed before I said a word.',
    rating: 5,
  },
  {
    text: 'HolyGans is my go-to now. Easy to shop, easy to wear, and they look the part.',
    rating: 5,
  },
] as const;

export const ABOUT_HEADLINE = 'The Art Of Stepping Out';
export const ABOUT_BODY =
  'Footwear is more than something you wear. It is part of how you present yourself to the world. The HolyGans Store helps men look good, feel confident and express their personal style through versatile footwear — confident without arrogance, stylish without flash, modern without chasing every trend.';

/** Brand colour system — use only these four */
export const BRAND_COLORS = {
  warmCream: '#F5F0E6',
  burntOrange: '#D96B2B',
  leatherTan: '#9B7655',
  sandBeige: '#D8C9B5',
} as const;
