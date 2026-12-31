export type ProductCategory =
  | 'Audio'
  | 'Wearables'
  | 'Charging'
  | 'Smart Home'
  | 'Accessories';

export type IllustrationKey =
  | 'over-ear-headphones'
  | 'wireless-earbuds'
  | 'portable-speaker'
  | 'studio-soundbar'
  | 'chronograph-watch'
  | 'slim-band'
  | 'ceramic-ring'
  | 'gan-wall-charger'
  | 'magnetic-dock'
  | 'slim-power-bank'
  | 'desk-lamp'
  | 'air-purifier'
  | 'climate-sensor'
  | 'laptop-stand'
  | 'cable-pouch'
  | 'usb-hub';

export type GalleryView = 'primary' | 'profile' | 'detail';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  shortTagline: string;
  description: string;
  illustration: IllustrationKey;
  finish: string;
  inStock: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  specifications: ProductSpec[];
  inTheBox: string[];
  accentTone: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type ThemeMode = 'light' | 'dark';

export interface ToastMessage {
  id: number;
  text: string;
  actionLabel?: string;
  actionTo?: string;
}
