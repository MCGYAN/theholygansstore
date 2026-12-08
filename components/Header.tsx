'use client';

import { SITE_NAME, HEADER_LOGO_LIGHT_PATH } from '@/lib/site-brand';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import MiniCart from './MiniCart';
import { useCart } from '@/context/CartContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useCMS } from '@/context/CMSContext';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Categories', href: '/categories' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistCount, setWishlistCount] = useState(0);
  const [user, setUser] = useState<any>(null);

  const { cartCount, isCartOpen, setIsCartOpen } = useCart();
  const { getSetting } = useCMS();

  const siteName = getSetting('site_name') || SITE_NAME;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const updateWishlistCount = () => {
      const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      setWishlistCount(wishlist.length);
    };

    updateWishlistCount();
    window.addEventListener('wishlistUpdated', updateWishlistCount);

    if (!isSupabaseConfigured()) {
      return () => {
        window.removeEventListener('wishlistUpdated', updateWishlistCount);
      };
    }

    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      window.removeEventListener('wishlistUpdated', updateWishlistCount);
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isSearchOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const iconBtn =
    'h-10 w-10 rounded-md flex items-center justify-center text-brand-cream border border-brand-cream/25 transition-colors duration-200 hover:border-brand-rose hover:text-brand-rose active:opacity-80';

  const headerContent = (
    <>
      <header
        data-store-header
        className="store-header-fixed mobile-header-glass safe-area-top bg-brand-tan border-b border-brand-sand/40"
      >
        <nav aria-label="Main navigation" className="relative">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Mobile */}
            <div className="lg:hidden flex items-center justify-between h-[4.75rem] gap-2">
              <Link href="/" className="flex shrink-0 select-none min-w-0" aria-label="Go to homepage">
                <img
                  src={HEADER_LOGO_LIGHT_PATH}
                  alt={siteName}
                  className="h-[3.1rem] w-auto max-w-[min(52vw,190px)] object-contain object-left"
                />
              </Link>
              <div className="flex items-center justify-end gap-2 shrink-0">
                <button className={iconBtn} onClick={() => setIsSearchOpen(true)} aria-label="Search">
                  <i className="ri-search-2-line text-[19px]" />
                </button>
                <div className="relative">
                  <button className={iconBtn} onClick={() => setIsCartOpen(!isCartOpen)} aria-label="Cart">
                    <i className="ri-shopping-bag-3-line text-[19px]" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] px-1 items-center justify-center rounded-md bg-brand-rose text-[10px] font-bold text-brand-cream">
                        {cartCount}
                      </span>
                    )}
                  </button>
                  <MiniCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
                </div>
              </div>
            </div>

            {/* Desktop */}
            <div className="hidden lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-6 lg:h-[5.75rem]">
              <div className="flex items-center gap-3">
                <Link href="/" className="flex items-center select-none" aria-label="Go to homepage">
                  <img
                    src={HEADER_LOGO_LIGHT_PATH}
                    alt={siteName}
                    className="h-[4.25rem] w-auto max-w-[280px] object-contain object-left"
                  />
                </Link>
              </div>

              <div className="hidden lg:flex items-center justify-center">
                <div className="flex items-center gap-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group relative px-4 py-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-brand-cream transition-colors hover:text-brand-rose"
                    >
                      {link.label}
                      <span className="absolute left-3 right-3 -bottom-0.5 h-px scale-x-0 bg-brand-rose transition-transform duration-300 ease-boutique group-hover:scale-x-100" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-1 sm:gap-2">
                <button className={iconBtn} onClick={() => setIsSearchOpen(true)} aria-label="Search">
                  <i className="ri-search-line text-xl" />
                </button>

                <Link href="/wishlist" className={`${iconBtn} relative hidden sm:flex`} aria-label="Wishlist">
                  <i className="ri-heart-3-line text-xl" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-md bg-brand-rose text-[10px] font-bold text-brand-cream">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                {user ? (
                  <Link href="/account" className={`${iconBtn} hidden sm:flex`} aria-label="Account">
                    <i className="ri-user-3-line text-xl" />
                  </Link>
                ) : (
                  <Link href="/auth/login" className={`${iconBtn} hidden sm:flex`} aria-label="Login">
                    <i className="ri-user-3-line text-xl" />
                  </Link>
                )}

                <div className="relative">
                  <button className={iconBtn} onClick={() => setIsCartOpen(!isCartOpen)} aria-label="Cart">
                    <i className="ri-shopping-bag-3-line text-xl" />
                    {cartCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-md bg-brand-rose text-[10px] font-bold text-brand-cream">
                        {cartCount}
                      </span>
                    )}
                  </button>
                  <MiniCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {isSearchOpen && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center pt-24 px-4">
          <button
            type="button"
            className="absolute inset-0 bg-brand-tan/50"
            aria-label="Close search"
            onClick={() => setIsSearchOpen(false)}
          />
          <div className="relative w-full max-w-xl bg-brand-cream border border-brand-sand rounded-md p-6 md:p-8 animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-2xl text-brand-plum">Search the collection</h3>
              <button
                type="button"
                className="w-10 h-10 flex items-center justify-center rounded-md text-brand-plum/60 hover:text-brand-plum hover:bg-brand-sand transition-colors"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close"
              >
                <i className="ri-close-line text-xl" />
              </button>
            </div>
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Try sneakers, classic shoes, sandals..."
                  className="boutique-input pr-14 text-base"
                  autoFocus
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-md bg-brand-rose text-brand-cream hover:bg-brand-plum transition-colors"
                  aria-label="Submit search"
                >
                  <i className="ri-arrow-right-line text-lg" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );

  if (!mounted) return null;
  return createPortal(headerContent, document.body);
}
