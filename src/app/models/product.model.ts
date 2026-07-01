export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  brand: string;
  category: CategoryType;
  subcategory: string;
  price: number;
  salePrice?: number;
  discountPercentage?: number;
  images: string[];
  thumbnail: string;
  specifications: Specification[];
  colors: ColorOption[];
  storageOptions: StorageOption[];
  rating: number;
  reviewCount: number;
  stock: number;
  soldCount: number;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  isFlashSale: boolean;
  flashSaleEnds?: Date;
  tags: string[];
  warranty: string;
  shippingInfo: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Specification {
  label: string;
  value: string;
}

export interface ColorOption {
  name: string;
  hex: string;
  image?: string;
}

export interface StorageOption {
  capacity: string;
  price: number;
  salePrice?: number;
}

export type CategoryType = 'smartphones' | 'tablets' | 'smartwatches' | 'earbuds' | 'chargers' | 'cases' | 'screen-protectors' | 'powerbanks' | 'accessories';

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  productCount: number;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  productCount: number;
  description: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  verified: boolean;
  createdAt: Date;
  likes: number;
}

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
  storage?: string;
  maxQuantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
  type: 'shipping' | 'billing' | 'both';
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: string;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  couponCode?: string;
  total: number;
  status: OrderStatus;
  trackingNumber?: string;
  estimatedDelivery: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  phone?: string;
  role: UserRole;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  wishlist: string[];
  createdAt: Date;
}

export type UserRole = 'customer' | 'admin';

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'stripe';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrderAmount: number;
  maxDiscount?: number;
  usageLimit: number;
  usedCount: number;
  expiresAt: Date;
  isActive: boolean;
}

export interface FilterOptions {
  category?: CategoryType;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  sortBy?: SortOption;
  search?: string;
  inStock?: boolean;
  isFlashSale?: boolean;
  page: number;
  limit: number;
}

export type SortOption = 'newest' | 'price-low' | 'price-high' | 'rating' | 'popular' | 'name-asc' | 'name-desc';

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AnalyticsData {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  revenueGrowth: number;
  ordersGrowth: number;
  customersGrowth: number;
  revenueByMonth: { month: string; revenue: number }[];
  ordersByStatus: { status: string; count: number }[];
  topProducts: { id: string; name: string; sales: number; revenue: number }[];
  categoryBreakdown: { category: string; count: number; revenue: number }[];
}

export interface Notification {
  id: string;
  type: 'order' | 'promo' | 'system' | 'wishlist';
  title: string;
  message: string;
  read: boolean;
  link?: string;
  createdAt: Date;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  role: string;
  content: string;
  rating: number;
}
