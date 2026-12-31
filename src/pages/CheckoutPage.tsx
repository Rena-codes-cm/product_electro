import { ArrowLeft, Check, Copy, ExternalLink, MessageCircle, ShoppingBag } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import {
  buildOrderSummaryText,
  buildWhatsAppUrl,
  formatPrice,
  resolveCartItems,
} from '../utils/format';

interface FormState {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function CheckoutPage() {
  const { cart, cartSubtotal, cartShipping, cartTotal, clearCart, showToast } = useStore();
  const items = useMemo(() => resolveCartItems(cart, PRODUCTS), [cart]);

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.address.trim().length < 8) {
      next.address = 'Please enter your complete street address.';
    }
    if (form.city.trim().length < 2) {
      next.city = 'Please enter your city.';
    }
    const pinDigits = form.pincode.replace(/\D/g, '');
    if (pinDigits.length !== 6) {
      next.pincode = 'Please enter a valid 6-digit PIN code.';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedMessage) {
      setPreparedMessage(null);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = buildOrderSummaryText(items, cartSubtotal, cartShipping, cartTotal, form);
    setPreparedMessage(message);
    setCopied(false);
    showToast('Order summary prepared for WhatsApp.');
  };

  const handleCopySummary = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      showToast('Order summary copied to clipboard.');
    } catch {
      showToast('Select the summary text below to copy it manually.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7] dark:bg-[#1E1E21]">
          <ShoppingBag className="h-6 w-6 text-[#7E6230] dark:text-[#D1B681]" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
          Nothing to check out yet
        </h1>
        <p className="mt-3 text-sm text-[#57534E] dark:text-[#ABA499]">
          Add an item to your cart before completing your delivery details.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3 text-sm font-medium text-[#FAF8F5] dark:text-[#121214]"
        >
          Browse products
        </Link>
      </div>
    );
  }

  const whatsappUrl = preparedMessage ? buildWhatsAppUrl(preparedMessage) : '';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B655D] dark:text-[#ABA499] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to cart
      </Link>

      <div className="mt-4 border-b border-[#E5DFD5] dark:border-[#2D2C29] pb-8">
        <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
          WhatsApp order request
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
          Checkout
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
          No online payment is taken here. Enter your delivery details to generate a pre-filled WhatsApp order message sent directly to {STORE_CONFIG.whatsappDisplay}.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Form */}
        <div className="lg:col-span-7">
          {!preparedMessage ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#ABA499]"
                >
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'checkout-name-error' : undefined}
                  placeholder="Aarav Nair"
                  className="mt-2 w-full rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] bg-[#FAF8F5] dark:bg-[#17171A] px-4 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
                />
                {errors.name && (
                  <p id="checkout-name-error" className="mt-1.5 text-xs text-[#9F3A38] dark:text-[#F09A97]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#ABA499]"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'checkout-phone-error' : undefined}
                  placeholder="+91 98765 43210"
                  className="mt-2 w-full rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] bg-[#FAF8F5] dark:bg-[#17171A] px-4 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
                />
                {errors.phone && (
                  <p id="checkout-phone-error" className="mt-1.5 text-xs text-[#9F3A38] dark:text-[#F09A97]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#ABA499]"
                >
                  Street Address *
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  autoComplete="street-address"
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'checkout-address-error' : undefined}
                  placeholder="Flat number, building name, street, landmark"
                  className="mt-2 w-full rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] bg-[#FAF8F5] dark:bg-[#17171A] px-4 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
                />
                {errors.address && (
                  <p id="checkout-address-error" className="mt-1.5 text-xs text-[#9F3A38] dark:text-[#F09A97]">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#ABA499]"
                  >
                    City *
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'checkout-city-error' : undefined}
                    placeholder="Bengaluru"
                    className="mt-2 w-full rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] bg-[#FAF8F5] dark:bg-[#17171A] px-4 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
                  />
                  {errors.city && (
                    <p id="checkout-city-error" className="mt-1.5 text-xs text-[#9F3A38] dark:text-[#F09A97]">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-pincode"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#ABA499]"
                  >
                    PIN Code *
                  </label>
                  <input
                    id="checkout-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    value={form.pincode}
                    onChange={(e) => handleChange('pincode', e.target.value)}
                    aria-invalid={Boolean(errors.pincode)}
                    aria-describedby={errors.pincode ? 'checkout-pincode-error' : undefined}
                    placeholder="560038"
                    className="mt-2 w-full rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] bg-[#FAF8F5] dark:bg-[#17171A] px-4 py-3 text-sm tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
                  />
                  {errors.pincode && (
                    <p id="checkout-pincode-error" className="mt-1.5 text-xs text-[#9F3A38] dark:text-[#F09A97]">
                      {errors.pincode}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#ABA499]"
                >
                  Delivery Notes (Optional)
                </label>
                <input
                  id="checkout-notes"
                  type="text"
                  value={form.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  placeholder="Preferred call window, ring size confirmation, etc."
                  className="mt-2 w-full rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] bg-[#FAF8F5] dark:bg-[#17171A] px-4 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-4 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                Place order via WhatsApp
              </button>
            </form>
          ) : (
            <div className="rounded-2xl border border-[#B8975A]/60 bg-[#F2EEE7]/60 dark:bg-[#18181B] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#7E6230] dark:text-[#D1B681]">
                <Check className="h-4 w-4" />
                <span>Order summary ready</span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
                Send your order on WhatsApp
              </h2>
              <p className="mt-2 text-sm text-[#57534E] dark:text-[#ABA499]">
                Click below to open WhatsApp with your pre-filled order details, or copy the message directly.
              </p>

              <pre className="mt-6 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#FAF8F5] dark:bg-[#121214] p-4 font-sans text-xs leading-relaxed text-[#1C1C1E] dark:text-[#E5E0D6]">
                {preparedMessage}
              </pre>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3.5 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="h-4 w-4" />
                  Open WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] px-5 py-3.5 text-sm font-medium text-[#1C1C1E] dark:text-[#F4F0E8] hover:border-[#B8975A] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied' : 'Copy text'}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DFD5] dark:border-[#2D2C29] pt-5 text-xs">
                <button
                  type="button"
                  onClick={() => setPreparedMessage(null)}
                  className="font-medium text-[#57534E] dark:text-[#ABA499] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] underline underline-offset-4 cursor-pointer"
                >
                  Edit delivery details
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    showToast('Cart cleared. Thank you for ordering with Easy Gadgets.');
                  }}
                  className="font-medium text-[#7E6230] dark:text-[#D1B681] hover:underline cursor-pointer"
                >
                  Clear cart after sending
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7]/55 dark:bg-[#17171A] p-6 lg:sticky lg:top-24">
            <h2 className="font-serif text-xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
              Order Summary
            </h2>

            <ul className="mt-5 divide-y divide-[#E5DFD5] dark:divide-[#2D2C29]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-start justify-between gap-4 py-3 text-sm">
                  <div>
                    <p className="font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">{product.name}</p>
                    <p className="text-xs text-[#6B655D] dark:text-[#ABA499]">
                      {product.finish} · Qty {quantity}
                    </p>
                  </div>
                  <span className="tabular-nums font-medium text-[#1C1C1E] dark:text-[#F4F0E8] shrink-0">
                    {formatPrice(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-t border-[#D8D0C2] dark:border-[#34322E] pt-4 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-[#57534E] dark:text-[#ABA499]">Subtotal</dt>
                <dd className="tabular-nums font-medium">{formatPrice(cartSubtotal)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#57534E] dark:text-[#ABA499]">Shipping</dt>
                <dd className="tabular-nums font-medium">
                  {cartShipping === 0 ? 'Complimentary' : formatPrice(cartShipping)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#D8D0C2] dark:border-[#34322E] pt-3 text-base font-semibold">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatPrice(cartTotal)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
