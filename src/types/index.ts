export type NavLink = {
  label: string;
  href: string;
  children?: NavLink[];
};

export type Category = {
  slug: string;
  name: string;
  /** Shorter label used in the shop filter (falls back to `name`). */
  label?: string;
};

export type Collection = {
  name: string;
  href: string;
  image: string;
};

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductDetail = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categorySlug: Category["slug"];
  price: number;
  /** Original price before discount; shows a strikethrough and "% OFF" badge when set. */
  compareAtPrice?: number;
  rating?: number;
  reviewCount?: number;
  description: string;
  colors: ProductColor[];
  sizes: string[];
  images: string[];
  details?: ProductDetail[];
  badge?: ProductBadge;
  inStock: boolean;
};

export type ProductBadge = "new" | "best-seller";

export type CartItem = {
  /** Unique per product + colour + size combination. */
  key: string;
  productId: Product["id"];
  color: ProductColor["name"];
  size: string;
  quantity: number;
};

export type PromoCode = {
  code: string;
  percentOff: number;
};

// Additional backend types
export type DbProduct = {
  id: string;
  store_id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  quantity: number;
  status: 'available' | 'reserved' | 'sold' | 'archived';
  created_at: string;
  updated_at: string;
};

export type DbProductWithImages = DbProduct & {
  product_images: Array<{
    id: string;
    image_url: string;
    storage_key: string;
    sort_order: number;
  }>;
};

export type DbCategory = {
  id: string;
  store_id: string;
  name: string;
  slug: string;
  created_at: string;
};

export type DbOrder = {
  id: string;
  store_id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  subtotal: number;
  delivery_fee: number;
  total: number;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  order_status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
  updated_at: string;
};

export type DbOrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  unit_price: number;
  quantity: number;
  created_at: string;
};

export type CheckoutFormData = {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  delivery_city?: string;
  delivery_instructions?: string;
};
