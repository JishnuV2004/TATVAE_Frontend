export interface Product {
  id: string;
  name: string;
  designNo: string;
  sku: string;
  collection: 'SAARA' | 'STHIRA' | 'KALĀ' | 'VYAKTHI' | 'RŪPA' | 'UTSAVA';
  essence: string;
  category: 'Earrings' | 'Necklaces' | 'Chains' | 'Bangles' | 'Bracelets' | 'Rings';
  gender: 'Women' | 'Men' | 'Kids' | 'Unisex';
  price: number;
  originalPrice?: number;
  images: string[];
  description: string;
  tagline: string;
  material: string;
  finish: string;
  stone: string;
  dimensions: string;
  weight?: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  inStock: boolean;
  features: string[];
  charm?: string;
  closure?: string;
}

export interface CollectionData {
  id: string;
  slug: string;
  name: string;
  essence: string;
  subtitle: string;
  description: string;
  heroImage: string;
  traits: string[];
  features: { title: string; description: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface Address {
  id: string;
  fullName: string;
  doorNo: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  isDefault: boolean;
  label: 'Home' | 'Work' | 'Other';
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  gender: string;
  dateOfBirth?: string;
  anniversary?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'Order Placed' | 'Order Confirmed' | 'Out for Delivery' | 'Delivered';
  estimatedDelivery: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: Address;
  paymentMethod: string;
}

