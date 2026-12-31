import { Heart, Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { cartCount, wishlistCount, theme, toggleTheme } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = searchValue.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DFD5] dark:border-[#2D2C29] bg-[#FAF8F5]/95 dark:bg-[#121214]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8] whitespace-nowrap shrink-0"
        >
          {STORE_CONFIG.name}
        </Link>

        {/* Zone 2: Primary navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 ${
                  isActive
                    ? 'text-[#7E6230] dark:text-[#D1B681]'
                    : 'text-[#4F4B45] dark:text-[#B9B2A7] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#B8975A]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Utility actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-label="Search products"
            aria-expanded={searchOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#EFEAE1] dark:hover:bg-[#1E1E21] transition-colors cursor-pointer"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#EFEAE1] dark:hover:bg-[#1E1E21] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#EFEAE1] dark:hover:bg-[#1E1E21] transition-colors"
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B8975A] px-1 text-[10px] font-semibold tabular-nums text-[#121214]">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#EFEAE1] dark:hover:bg-[#1E1E21] transition-colors"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1C1C1E] dark:bg-[#F4F0E8] px-1 text-[10px] font-semibold tabular-nums text-[#FAF8F5] dark:text-[#121214]">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-lg text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#EFEAE1] dark:hover:bg-[#1E1E21] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#E5DFD5] dark:border-[#2D2C29] bg-[#FAF8F5] dark:bg-[#121214]">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8"
          >
            <Search className="h-4 w-4 text-[#6B655D] dark:text-[#ABA499] shrink-0" />
            <input
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search headphones, chargers, lamps, stands..."
              autoFocus
              aria-label="Search Easy Gadgets catalog"
              className="w-full bg-transparent text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:outline-none py-1.5"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-4 py-2 text-xs font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="p-1.5 text-[#6B655D] dark:text-[#ABA499] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E5DFD5] dark:border-[#2D2C29] bg-[#FAF8F5] dark:bg-[#121214] px-4 py-4 sm:px-6"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F2EEE7] dark:bg-[#1E1E21] text-[#7E6230] dark:text-[#D1B681]'
                      : 'text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#F2EEE7] dark:hover:bg-[#1E1E21]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-2 mt-2 border-t border-[#E5DFD5] dark:border-[#2D2C29] flex items-center gap-4 px-3 text-sm">
              <Link
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#5C5750] dark:text-[#ABA499] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8]"
              >
                Wishlist ({wishlistCount})
              </Link>
              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#5C5750] dark:text-[#ABA499] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8]"
              >
                Cart ({cartCount})
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
