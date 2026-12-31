import { ArrowLeft, Heart, Minus, Plus, ShoppingBag, Truck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductIllustration } from '../components/ProductIllustration';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import type { GalleryView } from '../types';
import { formatPrice } from '../utils/format';

const GALLERY_VIEWS: Array<{ key: GalleryView; label: string }> = [
  { key: 'primary', label: 'Front View' },
  { key: 'profile', label: 'Angled View' },
  { key: 'detail', label: 'Detail Close-up' },
];

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = useMemo(() => PRODUCTS.find((item) => item.id === id), [id]);
  const [activeView, setActiveView] = useState<GalleryView>('primary');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveView('primary');
    setQuantity(1);
  }, [id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
          Not found
        </p>
        <h1 className="mt-3 font-serif text-3xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
          We couldn&apos;t find that product
        </h1>
        <p className="mt-3 text-sm text-[#57534E] dark:text-[#ABA499]">
          It may have moved or the link may be incomplete. Browse our full collection to explore available gadgets.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3 text-sm font-medium text-[#FAF8F5] dark:text-[#121214]"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const relatedProducts = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id,
  )
    .concat(PRODUCTS.filter((item) => item.category !== product.category))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#6B655D] dark:text-[#ABA499]">
        <Link to="/shop" className="inline-flex items-center gap-1 hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8]">
          <ArrowLeft className="h-3.5 w-3.5" />
          Shop
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8]"
        >
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#1C1C1E] dark:text-[#F4F0E8]">{product.name}</span>
      </nav>

      {/* Main Split View */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Image Gallery */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7] dark:bg-[#1E1E21]">
            <div className="aspect-[4/3] w-full">
              <ProductIllustration
                illustration={product.illustration}
                title={`${product.name} — ${GALLERY_VIEWS.find((v) => v.key === activeView)?.label}`}
                view={activeView}
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-4" role="group" aria-label="Product gallery views">
            {GALLERY_VIEWS.map((view) => {
              const selected = activeView === view.key;
              return (
                <button
                  key={view.key}
                  type="button"
                  onClick={() => setActiveView(view.key)}
                  aria-pressed={selected}
                  className={`overflow-hidden rounded-xl border text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#B8975A]'
                      : 'border-[#E5DFD5] dark:border-[#2D2C29] hover:border-[#B8975A]/60'
                  }`}
                >
                  <div className="aspect-[4/3] w-full">
                    <ProductIllustration
                      illustration={product.illustration}
                      title={`${product.name} ${view.label}`}
                      view={view.key}
                      className="w-full h-full"
                    />
                  </div>
                  <p
                    className={`border-t border-[#E5DFD5] dark:border-[#2D2C29] px-3 py-2 text-center text-[11px] font-medium ${
                      selected
                        ? 'text-[#7E6230] dark:text-[#D1B681]'
                        : 'text-[#6B655D] dark:text-[#ABA499]'
                    }`}
                  >
                    {view.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-2 text-xs text-[#6B655D] dark:text-[#ABA499]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.finish}</span>
              {product.inStock && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#7E6230] dark:text-[#D1B681] font-medium">In stock</span>
                </>
              )}
            </div>

            <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8] sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-2xl font-semibold tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8]">
              {formatPrice(product.price)}
            </p>
            <p className="mt-1 text-xs text-[#6B655D] dark:text-[#ABA499]">
              Inclusive of taxes. Payment confirmed directly via WhatsApp.
            </p>

            <p className="mt-6 text-sm leading-relaxed text-[#4F4B45] dark:text-[#C5BEB2]">
              {product.description}
            </p>

            {/* Quantity + Actions */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-xs font-medium uppercase tracking-wider text-[#6B655D] dark:text-[#ABA499]">
                  Quantity
                </span>
                <div className="inline-flex items-center rounded-lg border border-[#D8D0C2] dark:border-[#3A3834]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#F2EEE7] dark:hover:bg-[#1E1E21] rounded-l-lg transition-colors cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span
                    aria-live="polite"
                    className="w-10 text-center text-sm font-medium tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8]"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#F2EEE7] dark:hover:bg-[#1E1E21] rounded-r-lg transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => addToCart(product.id, quantity)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3.5 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to cart — {formatPrice(product.price * quantity)}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                  aria-pressed={saved}
                  className="inline-flex h-[48px] items-center justify-center gap-2 rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] px-5 text-sm font-medium text-[#1C1C1E] dark:text-[#F4F0E8] hover:border-[#B8975A] transition-colors cursor-pointer"
                >
                  <Heart
                    className={`h-4 w-4 ${saved ? 'fill-[#B8975A] text-[#B8975A]' : ''}`}
                  />
                  <span className="sm:sr-only">{saved ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7]/50 dark:bg-[#17171A] px-4 py-3 text-xs leading-relaxed text-[#57534E] dark:text-[#ABA499]">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#7E6230] dark:text-[#D1B681]" aria-hidden="true" />
                <p>
                  Complimentary shipping across India on orders of{' '}
                  <span className="tabular-nums font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
                    {formatPrice(STORE_CONFIG.freeShippingThreshold)}
                  </span>{' '}
                  or more. Standard shipping below threshold is{' '}
                  <span className="tabular-nums">{formatPrice(STORE_CONFIG.standardShippingFee)}</span>.
                </p>
              </div>
            </div>

            {/* Specifications Table */}
            <div className="mt-10 border-t border-[#E5DFD5] dark:border-[#2D2C29] pt-8">
              <h2 className="font-serif text-xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
                Specifications
              </h2>
              <dl className="mt-4 divide-y divide-[#E5DFD5] dark:divide-[#2D2C29]">
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="grid grid-cols-12 gap-4 py-3 text-sm">
                    <dt className="col-span-5 text-[#6B655D] dark:text-[#ABA499]">{spec.label}</dt>
                    <dd className="col-span-7 text-right font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* In the Box */}
            <div className="mt-8 border-t border-[#E5DFD5] dark:border-[#2D2C29] pt-6">
              <h2 className="font-serif text-lg font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
                In the Box
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-[#4F4B45] dark:text-[#B9B2A7]">
                {product.inTheBox.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1 w-1 rounded-full bg-[#B8975A]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 border-t border-[#E5DFD5] dark:border-[#2D2C29] pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
            You May Also Like
          </h2>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#7E6230] dark:text-[#D1B681] hover:underline whitespace-nowrap"
          >
            View all
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
