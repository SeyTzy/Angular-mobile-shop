import { Injectable, signal, computed } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';
import { MOCK_PRODUCTS } from '../shared/constants/mock-data';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private wishlistIds = signal<string[]>([]);
  
  ids = this.wishlistIds.asReadonly();
  count = computed(() => this.wishlistIds().length);

  private loadWishlist(): void {
    const saved = localStorage.getItem('wishlist');
    if (saved) {
      try { this.wishlistIds.set(JSON.parse(saved)); } catch { this.wishlistIds.set([]); }
    }
  }

  private saveWishlist(): void {
    localStorage.setItem('wishlist', JSON.stringify(this.wishlistIds()));
  }

  isInWishlist(productId: string): boolean {
    return this.wishlistIds().includes(productId);
  }

  toggle(productId: string): void {
    const ids = this.wishlistIds();
    if (ids.includes(productId)) {
      this.wishlistIds.set(ids.filter(id => id !== productId));
    } else {
      this.wishlistIds.set([...ids, productId]);
    }
    this.saveWishlist();
  }

  add(productId: string): void {
    if (!this.wishlistIds().includes(productId)) {
      this.wishlistIds.set([...this.wishlistIds(), productId]);
      this.saveWishlist();
    }
  }

  remove(productId: string): void {
    this.wishlistIds.set(this.wishlistIds().filter(id => id !== productId));
    this.saveWishlist();
  }

  getWishlistProducts(): Observable<Product[]> {
    return of(MOCK_PRODUCTS.filter(p => this.wishlistIds().includes(p.id)));
  }

  constructor() { this.loadWishlist(); }
}
