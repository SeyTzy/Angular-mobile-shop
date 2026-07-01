import { Injectable, signal } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Product, FilterOptions, PaginatedResponse } from '../models/product.model';
import { MOCK_PRODUCTS } from '../shared/constants/mock-data';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products = signal<Product[]>(MOCK_PRODUCTS);

  getProducts(filters?: Partial<FilterOptions>): Observable<PaginatedResponse<Product>> {
    let filtered = [...this.products()];
    
    if (filters?.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    if (filters?.brand) {
      filtered = filtered.filter(p => p.brand.toLowerCase() === filters.brand?.toLowerCase());
    }
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.brand.toLowerCase().includes(search) ||
        p.tags.some(t => t.toLowerCase().includes(search))
      );
    }
    if (filters?.minPrice !== undefined) {
      filtered = filtered.filter(p => (p.salePrice || p.price) >= filters.minPrice!);
    }
    if (filters?.maxPrice !== undefined) {
      filtered = filtered.filter(p => (p.salePrice || p.price) <= filters.maxPrice!);
    }
    if (filters?.inStock) {
      filtered = filtered.filter(p => p.stock > 0);
    }
    if (filters?.isFlashSale) {
      filtered = filtered.filter(p => p.isFlashSale);
    }

    const sortBy = filters?.sortBy || 'newest';
    switch (sortBy) {
      case 'price-low': filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price)); break;
      case 'price-high': filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price)); break;
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
      case 'popular': filtered.sort((a, b) => b.soldCount - a.soldCount); break;
      case 'name-asc': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name-desc': filtered.sort((a, b) => b.name.localeCompare(a.name)); break;
      default: filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    const page = filters?.page || 1;
    const limit = filters?.limit || 12;
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);

    return of({ data, total, page, limit, totalPages }).pipe(delay(300));
  }

  getProduct(slug: string): Observable<Product | undefined> {
    return of(this.products().find(p => p.slug === slug)).pipe(delay(200));
  }

  getFeaturedProducts(): Observable<Product[]> {
    return of(this.products().filter(p => p.isFeatured)).pipe(delay(200));
  }

  getNewArrivals(): Observable<Product[]> {
    return of(this.products().filter(p => p.isNew).slice(0, 8)).pipe(delay(200));
  }

  getBestSellers(): Observable<Product[]> {
    return of(this.products().filter(p => p.isBestSeller).slice(0, 8)).pipe(delay(200));
  }

  getFlashSales(): Observable<Product[]> {
    return of(this.products().filter(p => p.isFlashSale)).pipe(delay(200));
  }

  getRelatedProducts(productId: string): Observable<Product[]> {
    const product = this.products().find(p => p.id === productId);
    if (!product) return of([]);
    return of(this.products().filter(p => p.category === product.category && p.id !== productId).slice(0, 4)).pipe(delay(200));
  }

  searchProducts(query: string): Observable<Product[]> {
    const q = query.toLowerCase();
    return of(this.products().filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q)
    ).slice(0, 10)).pipe(delay(150));
  }
}
