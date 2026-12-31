import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { formatPrice } from '../utils/format';
import { ProductIllustration } from './ProductIllustration';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col h-full">
      <div className="relative overflow-hidden rounded-xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7] dark:bg-[#1E1E21] transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
        <Link
          to={`/product/${product.id}`}
          className="block aspect-[4/3] w-full overflow-hidden focus-visible:outline-offset-[-2px]"
          aria-label={`View details for ${product.name}`}
        >
          <ProductIllustration
            illustration={product.illustration}
            title={`${product.name} in ${product.finish}`}
            className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300 ease-out"
          />
        </Link>

        {/* Quiet text label for collection highlight (no pill capsule) */}
        {(product.newArrival || product.bestSeller) && (
          <span className="pointer-events-none absolute top-3.5 left-4 text-[11px] font-medium tracking-wide text-[#7E6230] dark:text-[#D1B681]">
            {product.newArrival ? 'New Arrival' : 'Best Seller'}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5]/90 dark:bg-[#141416]/85 text-[#1C1C1E] dark:text-[#F4F0E8] border border-[#E5DFD5] dark:border-[#2D2C29] transition-colors hover:border-[#B8975A] cursor-pointer"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              saved ? 'fill-[#B8975A] text-[#B8975A]' : ''
            }`}
          />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6B655D] dark:text-[#ABA499]">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.finish}</span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-1.5 font-serif text-lg font-medium leading-snug text-[#1C1C1E] dark:text-[#F4F0E8] hover:text-[#7E6230] dark:hover:text-[#D1B681] transition-colors"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-sm text-[#5C5750] dark:text-[#A8A196] line-clamp-2">
          {product.shortTagline}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#E5DFD5]/70 dark:border-[#2D2C29]/80">
          <span className="text-[15px] font-semibold tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8]">
            {formatPrice(product.price)}
          </span>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] px-3.5 py-2 text-xs font-medium text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#1C1C1E] hover:text-[#FAF8F5] hover:border-[#1C1C1E] dark:hover:bg-[#F4F0E8] dark:hover:text-[#1C1C1E] dark:hover:border-[#F4F0E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
