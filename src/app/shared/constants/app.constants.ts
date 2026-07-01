export const APP_NAME = 'PhoneHub';
export const APP_TAGLINE = 'Premium Phones & Accessories';

export const CATEGORIES = [
  { id: '1', name: 'Smartphones', slug: 'smartphones', icon: 'smartphone', image: '', productCount: 0 },
  { id: '2', name: 'Tablets', slug: 'tablets', icon: 'tablet', image: '', productCount: 0 },
  { id: '3', name: 'Smart Watches', slug: 'smart-watches', icon: 'watch', image: '', productCount: 0 },
  { id: '4', name: 'Wireless Earbuds', slug: 'wireless-earbuds', icon: 'headphones', image: '', productCount: 0 },
  { id: '5', name: 'Chargers', slug: 'chargers', icon: 'battery-charging', image: '', productCount: 0 },
  { id: '6', name: 'Phone Cases', slug: 'phone-cases', icon: 'backpack', image: '', productCount: 0 },
  { id: '7', name: 'Screen Protectors', slug: 'screen-protectors', icon: 'crop-original', image: '', productCount: 0 },
  { id: '8', name: 'Power Banks', slug: 'power-banks', icon: 'battery-std', image: '', productCount: 0 },
  { id: '9', name: 'Accessories', slug: 'accessories', icon: 'extension', image: '', productCount: 0 },
];

export const BRANDS = [
  { id: '1', name: 'Apple', slug: 'apple', logo: '', productCount: 0, description: '' },
  { id: '2', name: 'Samsung', slug: 'samsung', logo: '', productCount: 0, description: '' },
  { id: '3', name: 'Google', slug: 'google', logo: '', productCount: 0, description: '' },
  { id: '4', name: 'OnePlus', slug: 'oneplus', logo: '', productCount: 0, description: '' },
  { id: '5', name: 'Xiaomi', slug: 'xiaomi', logo: '', productCount: 0, description: '' },
  { id: '6', name: 'Sony', slug: 'sony', logo: '', productCount: 0, description: '' },
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'name-asc', label: 'Name: A-Z' },
  { value: 'name-desc', label: 'Name: Z-A' },
];

export const ORDER_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'confirmed', label: 'Confirmed', color: 'info' },
  { value: 'processing', label: 'Processing', color: 'primary' },
  { value: 'shipped', label: 'Shipped', color: 'primary' },
  { value: 'delivered', label: 'Delivered', color: 'success' },
  { value: 'cancelled', label: 'Cancelled', color: 'error' },
  { value: 'returned', label: 'Returned', color: 'error' },
];
