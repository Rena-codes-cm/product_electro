import { Link } from 'react-router-dom';
import { STORE_CONFIG } from '../config/store';
import { PRODUCT_CATEGORIES } from '../data/products';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7]/60 dark:bg-[#161618]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              to="/"
              className="font-serif text-2xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]"
            >
              {STORE_CONFIG.name}
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#5C5750] dark:text-[#ABA499]">
              {STORE_CONFIG.tagline} Priced in Indian Rupees with simple, personal ordering on WhatsApp.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#7E6230] dark:text-[#D1B681]">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(category)}`}
                    className="text-[#4F4B45] dark:text-[#B9B2A7] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#7E6230] dark:text-[#D1B681]">
              Store
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/shop"
                  className="text-[#4F4B45] dark:text-[#B9B2A7] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="text-[#4F4B45] dark:text-[#B9B2A7] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] transition-colors"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-[#4F4B45] dark:text-[#B9B2A7] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] transition-colors"
                >
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#4F4B45] dark:text-[#B9B2A7] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#4F4B45] dark:text-[#B9B2A7] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#7E6230] dark:text-[#D1B681]">
              Contact
            </h3>
            <address className="mt-4 not-italic space-y-2.5 text-sm text-[#4F4B45] dark:text-[#B9B2A7]">
              <p>
                {STORE_CONFIG.addressLine1}
                <br />
                {STORE_CONFIG.addressLine2}
              </p>
              <p>
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] transition-colors"
                >
                  {STORE_CONFIG.email}
                </a>
              </p>
              <p className="tabular-nums">{STORE_CONFIG.phone}</p>
              <p className="text-xs text-[#6B655D] dark:text-[#968F84]">{STORE_CONFIG.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E5DFD5] dark:border-[#2D2C29] pt-8 text-xs text-[#6B655D] dark:text-[#968F84] sm:flex-row sm:items-center">
          <p>
            © {year} {STORE_CONFIG.name}. Static storefront demonstration.
          </p>
          <p>No online payments are processed on this site.</p>
        </div>
      </div>
    </footer>
  );
}
