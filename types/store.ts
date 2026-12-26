export interface Category {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  order: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  price: number;
  salePrice?: number;
  category: string;
  ageLabel: string;
  tags: string[];
  images: string[];
  sizes: string[];
  fabric: string;
  care: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  title: string;
  ageLabel: string;
  size: string;
  price: number;
  image: string;
  quantity: number;
}

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  region: "kerala" | "outside";
  items: {
    title: string;
    size: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  discountTotal: number;
  shippingFee: number;
  grandTotal: number;
  paymentMethod: "upi" | "cod" | "whatsapp";
  status: OrderStatus;
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  piece: string;
  rating: number;
  quote: string;
}
