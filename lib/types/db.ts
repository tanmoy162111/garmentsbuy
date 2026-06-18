/** Hand-maintained row types matching supabase/schema.sql. Keep in sync with
 *  the schema (or regenerate with `supabase gen types typescript`). */

export type PurchaseMode = "online" | "quote" | "both";
export type ProductStatus = "draft" | "active" | "archived";
export type OrderType = "payment" | "quote";
export type OrderStatus = "pending" | "paid" | "quoted" | "confirmed" | "cancelled";
export type UserRole = "buyer" | "admin";

export type Category = {
  id: string;
  slug: string;
  name: string;
  parent_id: string | null;
  position: number;
  image_url: string | null;
  blurb: string | null;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category_id: string | null;
  description: string | null;
  fabric: string | null;
  base_price: number;
  currency: string;
  moq: number;
  sizes: string[];
  colors: string[];
  images: string[];
  purchase_mode: PurchaseMode;
  status: ProductStatus;
  created_at: string;
  updated_at: string;
};

export type Order = {
  id: string;
  type: OrderType;
  status: OrderStatus;
  buyer_id: string | null;
  buyer_name: string;
  buyer_email: string;
  buyer_company: string | null;
  buyer_phone: string | null;
  shipping_address: Record<string, unknown> | null;
  currency: string;
  subtotal: number;
  stripe_payment_intent_id: string | null;
  notes: string | null;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  unit_price: number;
  quantity: number;
  size: string | null;
  color: string | null;
  line_total: number;
};

export type Profile = {
  id: string;
  full_name: string | null;
  company: string | null;
  role: UserRole;
  created_at: string;
};

/** A cart line as held in localStorage before it becomes an order_item. */
export type CartLine = {
  productId: string;
  slug: string;
  name: string;
  unitPrice: number;
  currency: string;
  moq: number;
  purchaseMode: PurchaseMode;
  quantity: number;
  size?: string;
  color?: string;
  image?: string;
};
