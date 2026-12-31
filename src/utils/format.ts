import { STORE_CONFIG } from '../config/store';
import type { CartItem, Product } from '../types';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return inrFormatter.format(amount);
}

export function calculateShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= STORE_CONFIG.freeShippingThreshold
    ? 0
    : STORE_CONFIG.standardShippingFee;
}

export interface OrderCustomerDetails {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  notes?: string;
}

export function buildOrderSummaryText(
  items: Array<{ product: Product; quantity: number }>,
  subtotal: number,
  shipping: number,
  total: number,
  customer: OrderCustomerDetails,
): string {
  const lines: string[] = [
    `Hello ${STORE_CONFIG.name}, I would like to place an order:`,
    '',
    'Order Summary:',
  ];

  items.forEach(({ product, quantity }, idx) => {
    lines.push(
      `${idx + 1}. ${product.name} (${product.finish}) x ${quantity} — ${formatPrice(
        product.price * quantity,
      )}`,
    );
  });

  lines.push('');
  lines.push(`Subtotal: ${formatPrice(subtotal)}`);
  lines.push(
    `Shipping: ${shipping === 0 ? 'Complimentary' : formatPrice(shipping)}`,
  );
  lines.push(`Total: ${formatPrice(total)}`);
  lines.push('');
  lines.push('Delivery Details:');
  lines.push(`Name: ${customer.name}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(`Address: ${customer.address}, ${customer.city} - ${customer.pincode}`);

  if (customer.notes && customer.notes.trim().length > 0) {
    lines.push(`Notes: ${customer.notes.trim()}`);
  }

  lines.push('');
  lines.push('Payment: To be confirmed on WhatsApp.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function resolveCartItems(
  cart: CartItem[],
  products: Product[],
): Array<{ product: Product; quantity: number }> {
  return cart
    .map((entry) => {
      const product = products.find((item) => item.id === entry.productId);
      return product ? { product, quantity: entry.quantity } : null;
    })
    .filter((entry): entry is { product: Product; quantity: number } => entry !== null);
}
