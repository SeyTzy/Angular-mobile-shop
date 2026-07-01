import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../../../services/product.service';
import { AppStore } from '../../../stores/app.store';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-search-overlay',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    @if (store.searchOpen()) {
      <div class="fixed inset-0 bg-black/50 z-50" (click)="store.toggleSearch()"></div>
      <div class="fixed top-0 left-0 right-0 z-50 bg-white shadow-xl animate-slideDown">
        <div class="page-container py-4">
          <div class="relative">
            <span class="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
            <input
              type="text"
              placeholder="Search products, brands, categories..."
              [value]="query()"
              (input)="onSearch($event)"
              class="w-full pl-12 pr-12 py-4 text-lg bg-gray-50 rounded-2xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/20"
              autofocus
            >
            <button (click)="store.toggleSearch()" class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <span class="material-icons">close</span>
            </button>
          </div>
          @if (results().length > 0) {
            <div class="mt-4 max-h-96 overflow-y-auto space-y-2">
              @for (product of results(); track product.id) {
                <a [routerLink]="['/product', product.slug]" (click)="store.toggleSearch()" class="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all">
                  <img [src]="product.thumbnail" [alt]="product.name" class="w-12 h-12 rounded-lg object-cover bg-gray-100">
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">{{product.name}}</p>
                    <p class="text-xs text-gray-500">{{product.brand}}</p>
                  </div>
                  <div class="text-right">
                    <p class="text-sm font-semibold">{{product.salePrice || product.price | currency}}</p>
                    @if (product.salePrice) {
                      <p class="text-xs text-gray-400 line-through">{{product.price | currency}}</p>
                    }
                  </div>
                </a>
              }
            </div>
          } @else if (query().length > 0) {
            <div class="mt-8 text-center text-gray-500">No products found for "{{query()}}"</div>
          }
        </div>
      </div>
    }
  `,
  styles: [`:host { display: contents; }`]
})
export class SearchOverlayComponent {
  private productService = inject(ProductService);
  store = inject(AppStore);
  query = signal('');
  results = signal<Product[]>([]);

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    if (value.length >= 2) {
      this.productService.searchProducts(value).subscribe(results => this.results.set(results));
    } else {
      this.results.set([]);
    }
  }
}
