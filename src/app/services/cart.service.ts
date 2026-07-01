import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems = signal<CartItem[]>([]);
  
  items = this.cartItems.asReadonly();
  itemCount = computed(() => this.cartItems().reduce((sum, item) => sum + item.quantity, 0));
  subtotal = computed(() => this.cartItems().reduce((sum, item) => sum + item.price * item.quantity, 0));
  
  private loadCart(): void {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try { this.cartItems.set(JSON.parse(saved)); } catch { this.cartItems.set([]); }
    }
  }

  private saveCart(): void {
    localStorage.setItem('cart', JSON.stringify(this.cartItems()));
  }

  addItem(item: CartItem): void {
    const items = this.cartItems();
    const existing = items.find(i => i.productId === item.productId && i.color === item.color && i.storage === item.storage);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + item.quantity, item.maxQuantity);
      this.cartItems.set([...items]);
    } else {
      this.cartItems.set([...items, { ...item, quantity: Math.min(item.quantity, item.maxQuantity) }]);
    }
    this.saveCart();
  }

  updateQuantity(productId: string, quantity: number, color?: string, storage?: string): void {
    const items = this.cartItems().map(i => 
      i.productId === productId && i.color === color && i.storage === storage 
        ? { ...i, quantity: Math.min(quantity, i.maxQuantity) } 
        : i
    );
    this.cartItems.set(items);
    this.saveCart();
  }

  removeItem(productId: string, color?: string, storage?: string): void {
    this.cartItems.set(this.cartItems().filter(i => !(i.productId === productId && i.color === color && i.storage === storage)));
    this.saveCart();
  }

  clearCart(): void {
    this.cartItems.set([]);
    localStorage.removeItem('cart');
  }

  constructor() {
    this.loadCart();
  }
}
