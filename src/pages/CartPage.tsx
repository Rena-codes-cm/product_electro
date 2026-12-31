import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductIllustration } from '../components/ProductIllustration';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { formatPrice, resolveCartItems } from '../utils/format';

export function CartPage() {
  const {
    cart,
    cartSubtotal,
    cartShipping,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const items = resolveCartItems(cart, PRODUCTS);
  const amountForFreeShipping = Math.max(0, STORE_CONFIG.freeShippingThreshold - cartSubtotal);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7] dark:bg-[#1E1E21]">
          <ShoppingBag className="h-6 w-6 text-[#7E6230] dark:text-[#D1B681]" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
          Your cart is empty
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
          When you add audio gear, wearables, or desk accessories, they will appear here ready for checkout.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity"
          >
            Browse products
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/wishlist"
            className="rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] px-6 py-3 text-sm font-medium text-[#1C1C1E] dark:text-[#F4F0E8] hover:border-[#B8975A] transition-colors"
          >
            View wishlist
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E5DFD5] dark:border-[#2D2C29] pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
            Your bag
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
            Shopping Cart
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-medium text-[#6B655D] dark:text-[#ABA499] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] underline underline-offset-4 cursor-pointer"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Line items */}
        <div className="lg:col-span-8 divide-y divide-[#E5DFD5] dark:divide-[#2D2C29] border-b border-[#E5DFD5] dark:border-[#2D2C29]">
          {items.map(({ product, quantity }) => (
            <article key={product.id} className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center">
              <Link
                to={`/product/${product.id}`}
                className="block h-28 w-full shrink-0 overflow-hidden rounded-xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7] dark:bg-[#1E1E21] sm:h-28 sm:w-36"
              >
                <ProductIllustration
                  illustration={product.illustration}
                  title={product.name}
                  className="w-full h-full"
                />
              </Link>

              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#6B655D] dark:text-[#ABA499]">
                  {product.category} · {product.finish}
                </p>
                <Link
                  to={`/product/${product.id}`}
                  className="mt-1 block font-serif text-lg font-medium text-[#1C1C1E] dark:text-[#F4F0E8] hover:text-[#7E6230] dark:hover:text-[#D1B681] transition-colors"
                >
                  {product.name}
                </Link>
                <p className="mt-1 text-sm tabular-nums text-[#57534E] dark:text-[#ABA499]">
                  {formatPrice(product.price)} each
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
                <span className="text-base font-semibold tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8]">
                  {formatPrice(product.price * quantity)}
                </span>

                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center rounded-lg border border-[#D8D0C2] dark:border-[#3A3834]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label={`Decrease quantity of ${product.name}`}
                      className="flex h-8 w-8 items-center justify-center text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#F2EEE7] dark:hover:bg-[#1E1E21] rounded-l-lg cursor-pointer"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-xs font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label={`Increase quantity of ${product.name}`}
                      className="flex h-8 w-8 items-center justify-center text-[#1C1C1E] dark:text-[#F4F0E8] hover:bg-[#F2EEE7] dark:hover:bg-[#1E1E21] rounded-r-lg cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.name} from cart`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6B655D] dark:text-[#ABA499] hover:text-[#9F3A38] dark:hover:text-[#E28582] hover:bg-[#F2EEE7] dark:hover:bg-[#1E1E21] transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7]/55 dark:bg-[#17171A] p-6 lg:sticky lg:top-24">
            <h2 className="font-serif text-xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
              Order Summary
            </h2>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-[#57534E] dark:text-[#ABA499]">Subtotal</dt>
                <dd className="font-medium tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8]">
                  {formatPrice(cartSubtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#57534E] dark:text-[#ABA499]">Shipping</dt>
                <dd className="font-medium tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8]">
                  {cartShipping === 0 ? 'Complimentary' : formatPrice(cartShipping)}
                </dd>
              </div>
            </dl>

            {amountForFreeShipping > 0 && (
              <p className="mt-4 rounded-lg border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#FAF8F5] dark:bg-[#121214] px-3.5 py-2.5 text-xs text-[#57534E] dark:text-[#ABA499]">
                Add <span className="font-semibold tabular-nums text-[#7E6230] dark:text-[#D1B681]">{formatPrice(amountForFreeShipping)}</span> more for complimentary shipping.
              </p>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-[#D8D0C2] dark:border-[#34322E] pt-5">
              <span className="text-sm font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">Total</span>
              <span className="text-xl font-semibold tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8]">
                {formatPrice(cartTotal)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3.5 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity"
            >
              Proceed to checkout
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/shop"
              className="mt-3 block text-center text-xs font-medium text-[#6B655D] dark:text-[#ABA499] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8]"
            >
              Continue shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
