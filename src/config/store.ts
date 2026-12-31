/**
 * Central store configuration for Easy Gadgets.
 * Update the WhatsApp number and contact details in this single file.
 */
export const STORE_CONFIG = {
  name: 'Easy Gadgets',
  tagline: 'Refined technology for quiet, effortless daily living.',
  /**
   * International WhatsApp number without "+" or spaces.
   * Example for India: '919876543210'
   */
  whatsappNumber: '919876543210',
  whatsappDisplay: '+91 98765 43210',
  email: 'hello@easygadgets.in',
  phone: '+91 98765 43210',
  addressLine1: '14 Indiranagar 12th Main',
  addressLine2: 'Bengaluru, Karnataka 560038, India',
  hours: 'Monday – Saturday, 10:00 AM – 7:00 PM IST',
  currencySymbol: '₹',
  freeShippingThreshold: 4999,
  standardShippingFee: 149,
} as const;
