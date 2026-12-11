export type Category = "Trousers" | "Shirts" | "Sets" | "Occasion";

export const CATEGORIES: Category[] = ["Trousers", "Shirts", "Sets", "Occasion"];

/** Who a piece is cut for. The label dresses everyone, so most pieces are Unisex. */
export type Audience = "Women" | "Men" | "Unisex";

export const AUDIENCES: Audience[] = ["Women", "Men", "Unisex"];

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  audience: Audience;
  /** Price in whole naira. */
  price: number;
  /** Optional "was" price in whole naira, shown struck through. */
  compareAtPrice?: number;
  summary: string;
  description: string;
  details: string[];
  sizes: string[];
  colours: string[];
  images: string[];
  /** null = made to order, 0 = sold out. */
  stock: number | null;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CartLine = { id: string; size: string; qty: number };

export type OrderItem = {
  productId: string;
  name: string;
  size: string;
  qty: number;
  unitPrice: number;
  image?: string;
};

export type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  note?: string;
};

export type Order = {
  reference: string;
  items: OrderItem[];
  subtotal: number;
  delivery: number;
  deliveryZone: string;
  total: number;
  customer: Customer;
  status: "paid" | "pending";
  channel?: string;
  paidAt: string;
};

export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt"> & {
  id?: string;
  createdAt?: string;
};
