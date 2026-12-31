import { ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export function WishlistPage() {
  const { wishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((product) => wishlist.includes(product.id));

  if (savedProducts.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7] dark:bg-[#1E1E21]">
          <Heart className="h-6 w-6 text-[#7E6230] dark:text-[#D1B681]" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
          Your wishlist is empty
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
          Tap the heart icon on any gadget to save it here for later comparison.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity"
        >
          Explore catalogue
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E5DFD5] dark:border-[#2D2C29] pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
            Saved pieces
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
            Wishlist
          </h1>
          <p className="mt-2 text-sm text-[#57534E] dark:text-[#ABA499] tabular-nums">
            {savedProducts.length} {savedProducts.length === 1 ? 'item' : 'items'} saved on this device
          </p>
        </div>

        <button
          type="button"
          onClick={() => savedProducts.forEach((product) => addToCart(product.id, 1))}
          className="rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] px-5 py-2.5 text-xs font-medium text-[#1C1C1E] dark:text-[#F4F0E8] hover:border-[#B8975A] transition-colors cursor-pointer"
        >
          Add all to cart
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {savedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
