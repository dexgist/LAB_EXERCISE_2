export interface ProductVariation {
  size?: string;
  color?: string;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: Date;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  description: string;
  images: string[];
  dimensions: string;
  material?: string;
  stock: number;
  rating: number;
  reviews: Review[];
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariation: ProductVariation;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  paymentMethod: string;
  status: OrderStatus;
  date: Date;
  estimatedDelivery?: Date;
  shippingMethod?: string;
  notes?: string;
}

export enum OrderStatus {
  PENDING = 'Pending',
  PROCESSING = 'Processing',
  SHIPPED = 'Shipped',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}
