import { motion } from 'framer-motion';
import { ArrowRight, Check, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductIllustration } from '../components/ProductIllustration';
import { STORE_CONFIG } from '../config/store';
import { CATEGORY_SUMMARIES, PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import type { IllustrationKey, ProductCategory } from '../types';
import { formatPrice } from '../utils/format';

const CATEGORY_ILLUSTRATIONS: Record<ProductCategory, IllustrationKey> = {
  Audio: 'over-ear-headphones',
  Wearables: 'chronograph-watch',
  Charging: 'magnetic-dock',
  'Smart Home': 'desk-lamp',
  Accessories: 'laptop-stand',
};

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Thoughtful Build Quality',
    text: 'Every item is selected for durable materials, calm finishes, and dependable everyday longevity.',
  },
  {
    icon: Truck,
    title: 'Complimentary Shipping',
    text: `Free insured delivery across India on orders of ${formatPrice(STORE_CONFIG.freeShippingThreshold)} or more.`,
  },
  {
    icon: PackageCheck,
    title: 'Simple WhatsApp Ordering',
    text: 'Confirm stock, delivery timing, and preferred payment method directly with our team before you pay.',
  },
];

export function HomePage() {
  const heroProduct = PRODUCTS[0]; // Kora Quiet Over-Ear Headphones
  const bestSellers = useMemo(() => PRODUCTS.filter((p) => p.bestSeller).slice(0, 3), []);
  const newArrivals = useMemo(() => PRODUCTS.filter((p) => p.newArrival).slice(0, 3), []);

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="border-b border-[#E5DFD5] dark:border-[#2D2C29]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
              Curated Everyday Hardware
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8] sm:text-5xl lg:text-[3.5rem]">
              Calm design for the tools you reach for every day.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#57534E] dark:text-[#B5AEA2]">
              Explore tactile audio, understated wearables, compact charging, and serene home essentials crafted to sit effortlessly on your desk and travel light.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3.5 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Explore collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={`/product/${heroProduct.id}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] px-6 py-3.5 text-sm font-medium text-[#1C1C1E] dark:text-[#F4F0E8] hover:border-[#B8975A] transition-colors whitespace-nowrap"
              >
                View featured piece
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
            className="lg:col-span-6"
          >
            <Link
              to={`/product/${heroProduct.id}`}
              className="group block overflow-hidden rounded-2xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7] dark:bg-[#1E1E21]"
            >
              <div className="aspect-[4/3] w-full">
                <ProductIllustration
                  illustration={heroProduct.illustration}
                  title={heroProduct.name}
                  className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#E5DFD5] dark:border-[#2D2C29] bg-[#FAF8F5] dark:bg-[#17171A] px-6 py-4">
                <div>
                  <p className="text-xs text-[#6B655D] dark:text-[#ABA499]">Featured · {heroProduct.category}</p>
                  <p className="mt-0.5 font-serif text-lg font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
                    {heroProduct.name}
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8] whitespace-nowrap">
                  {formatPrice(heroProduct.price)}
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
              Browse by department
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
              Featured Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#7E6230] dark:text-[#D1B681] hover:underline whitespace-nowrap"
          >
            View all {PRODUCTS.length} items
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCT_CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/shop?category=${encodeURIComponent(category)}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#FAF8F5] dark:bg-[#18181B] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#B8975A]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E5DFD5] dark:border-[#2D2C29]">
                <ProductIllustration
                  illustration={CATEGORY_ILLUSTRATIONS[category]}
                  title={`${category} category illustration`}
                  className="w-full h-full group-hover:scale-[1.05] transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
                  {category}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B655D] dark:text-[#ABA499]">
                  {CATEGORY_SUMMARIES[category]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Best Sellers */}
      <section className="border-t border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7]/45 dark:bg-[#161618]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
                Signature essentials
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
                Best Sellers
              </h2>
            </div>
            <Link
              to="/shop?sort=best-sellers"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7E6230] dark:text-[#D1B681] hover:underline whitespace-nowrap"
            >
              Shop best sellers
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. New Arrivals */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
              Freshly added
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/shop?sort=new-arrivals"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7E6230] dark:text-[#D1B681] hover:underline whitespace-nowrap"
          >
            Explore new arrivals
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Why Shop With Us */}
      <section className="border-t border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7]/45 dark:bg-[#161618]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
              Our promise
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
              Why Shop With Easy Gadgets
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="space-y-3 border-t border-[#D8D0C2] dark:border-[#34322E] pt-6">
                <Icon className="h-5 w-5 text-[#7E6230] dark:text-[#D1B681]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Newsletter (Visual Demo Only) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#FAF8F5] dark:bg-[#18181B] px-6 py-12 text-center sm:px-12">
          <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
            Newsletter · Visual Demo Only
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
            Notes on quiet launches
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
            Occasional updates when new pieces enter the catalogue. This signup form is a visual demonstration and does not send emails.
          </p>

          {subscribed ? (
            <div className="mt-8 inline-flex items-center gap-2 rounded-lg border border-[#B8975A]/50 bg-[#F2EEE7] dark:bg-[#23221F] px-5 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8]">
              <Check className="h-4 w-4 text-[#7E6230] dark:text-[#D1B681]" />
              <span>Demo confirmation — no address was stored or emailed.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="flex-1 rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] bg-[#FAF8F5] dark:bg-[#121214] px-4 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
