import { Component, inject, signal, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Product, FilterOptions } from '../../models/product.model';
import { CATEGORIES, BRANDS, SORT_OPTIONS } from '../../shared/constants/app.constants';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [NgClass, FormsModule, ProductCardComponent],
  template: `
    <div class="page-container py-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">All Products</h1>
        <p class="text-gray-500 mt-1">Discover our complete collection</p>
      </div>

      <div class="flex gap-8">
        <!-- Filters Sidebar -->
        <aside class="hidden lg:block w-64 flex-shrink-0">
          <div class="sticky top-24 space-y-6">
            <!-- Category -->
            <div>
              <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Category</h3>
              <div class="space-y-2">
                <button (click)="setFilter('category', undefined)" class="w-full text-left px-3 py-2 rounded-lg text-sm transition-all" [ngClass]="{'bg-primary/10 text-primary font-medium': !activeFilters().category, 'text-gray-600 hover:bg-gray-50': activeFilters().category}">All Categories</button>
                @for (cat of categories; track cat.id) {
                  <button (click)="setFilter('category', cat.slug)" class="w-full text-left px-3 py-2 rounded-lg text-sm transition-all" [ngClass]="{'bg-primary/10 text-primary font-medium': activeFilters().category === cat.slug, 'text-gray-600 hover:bg-gray-50': activeFilters().category !== cat.slug}">{{cat.name}}</button>
                }
              </div>
            </div>

            <!-- Brand -->
            <div>
              <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Brand</h3>
              <div class="space-y-2">
                <button (click)="setFilter('brand', undefined)" class="w-full text-left px-3 py-2 rounded-lg text-sm transition-all" [ngClass]="{'bg-primary/10 text-primary font-medium': !activeFilters().brand, 'text-gray-600 hover:bg-gray-50': activeFilters().brand}">All Brands</button>
                @for (brand of brands; track brand.id) {
                  <button (click)="setFilter('brand', brand.slug)" class="w-full text-left px-3 py-2 rounded-lg text-sm transition-all" [ngClass]="{'bg-primary/10 text-primary font-medium': activeFilters().brand === brand.slug, 'text-gray-600 hover:bg-gray-50': activeFilters().brand !== brand.slug}">{{brand.name}}</button>
                }
              </div>
            </div>

            <!-- Price Range -->
            <div>
              <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Price Range</h3>
              <div class="space-y-3">
                <input type="range" min="0" max="5000" step="100" [value]="maxPrice()" (input)="onPriceChange($event)" class="w-full accent-primary">
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-500">$0</span>
                  <span class="font-medium text-gray-900">Up to {{'$' + maxPrice()}}</span>
                </div>
              </div>
            </div>

            <!-- Rating -->
            <div>
              <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Minimum Rating</h3>
              <div class="space-y-2">
                @for (rating of [4, 3, 2, 1]; track rating) {
                  <button (click)="setFilter('rating', activeFilters().rating === rating ? undefined : rating)" class="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all" [ngClass]="{'bg-primary/10': activeFilters().rating === rating, 'text-gray-600 hover:bg-gray-50': activeFilters().rating !== rating}">
                    @for (star of [1,2,3,4,5]; track star) {
                      <span class="material-icons text-sm" [ngClass]="star <= rating ? 'text-warning' : 'text-gray-200'">star</span>
                    }
                    <span class="text-gray-400">& up</span>
                  </button>
                }
              </div>
            </div>

            <!-- In Stock -->
            <label class="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" [checked]="activeFilters().inStock" (change)="setFilter('inStock', !activeFilters().inStock)" class="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary">
              <span class="text-sm text-gray-700">In Stock Only</span>
            </label>

            <button (click)="clearFilters()" class="w-full btn-outline text-sm py-2">Clear Filters</button>
          </div>
        </aside>

        <!-- Main Content -->
        <div class="flex-1">
          <!-- Toolbar -->
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <p class="text-sm text-gray-500">Showing {{response().data.length}} of {{response().total}} results</p>
            <div class="flex items-center gap-3">
              <!-- Mobile Filter Toggle -->
              <button (click)="mobileFiltersOpen.set(!mobileFiltersOpen())" class="lg:hidden btn-secondary text-sm py-2 px-4">
                <span class="material-icons text-lg mr-1">filter_list</span>Filters
              </button>
              <select [value]="activeFilters().sortBy" (change)="setFilter('sortBy', $any($event.target).value)" class="select-field text-sm py-2 px-3 w-auto">
                @for (opt of sortOptions; track opt.value) {
                  <option [value]="opt.value">{{opt.label}}</option>
                }
              </select>
            </div>
          </div>

          <!-- Mobile Filters -->
          @if (mobileFiltersOpen()) {
            <div class="lg:hidden fixed inset-0 z-50">
              <div class="absolute inset-0 bg-black/50" (click)="mobileFiltersOpen.set(false)"></div>
              <div class="absolute left-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto shadow-xl">
                <div class="flex items-center justify-between mb-6">
                  <h3 class="font-semibold">Filters</h3>
                  <button (click)="mobileFiltersOpen.set(false)" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100"><span class="material-icons">close</span></button>
                </div>
                <!-- Same filter content as sidebar, but simplified -->
                <p class="text-sm text-gray-500">Filters available on desktop</p>
              </div>
            </div>
          }

          <!-- Product Grid -->
          @if (loading()) {
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              @for (item of [1,2,3,4,5,6]; track item) {
                <div class="card overflow-hidden">
                  <div class="skeleton aspect-square"></div>
                  <div class="p-4 space-y-2">
                    <div class="skeleton h-3 w-1/3"></div>
                    <div class="skeleton h-4 w-2/3"></div>
                    <div class="skeleton h-3 w-1/4"></div>
                  </div>
                </div>
              }
            </div>
          } @else if (response().data.length === 0) {
            <div class="text-center py-20">
              <div class="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <span class="material-icons text-3xl text-gray-400">search_off</span>
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-1">No products found</h3>
              <p class="text-sm text-gray-500 mb-6">Try adjusting your filters</p>
              <button (click)="clearFilters()" class="btn-primary">Clear Filters</button>
            </div>
          } @else {
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              @for (product of response().data; track product.id) {
                <app-product-card [product]="product" />
              }
            </div>
          }

          <!-- Pagination -->
          @if (response().totalPages > 1) {
            <div class="flex items-center justify-center gap-2 mt-8">
              <button (click)="goToPage(activeFilters().page - 1)" [disabled]="activeFilters().page <= 1" class="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                <span class="material-icons text-sm">chevron_left</span>
              </button>
              @for (p of [].constructor(response().totalPages); track $index) {
                <button (click)="goToPage($index + 1)" class="w-10 h-10 rounded-xl text-sm font-medium transition-all" [ngClass]="activeFilters().page === $index + 1 ? 'bg-primary text-white' : 'border border-gray-200 hover:bg-gray-50'">{{$index + 1}}</button>
              }
              <button (click)="goToPage(activeFilters().page + 1)" [disabled]="activeFilters().page >= response().totalPages" class="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                <span class="material-icons text-sm">chevron_right</span>
              </button>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export default class ShopComponent implements OnInit {
  private productService = inject(ProductService);

  categories = CATEGORIES;
  brands = BRANDS;
  sortOptions = SORT_OPTIONS;
  response = signal<{ data: Product[]; total: number; page: number; limit: number; totalPages: number }>({ data: [], total: 0, page: 1, limit: 12, totalPages: 0 });
  activeFilters = signal<FilterOptions>({ page: 1, limit: 12, sortBy: 'newest' });
  loading = signal(true);
  mobileFiltersOpen = signal(false);
  maxPrice = signal(5000);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.productService.getProducts(this.activeFilters()).subscribe(res => {
      this.response.set(res);
      this.loading.set(false);
    });
  }

  setFilter(key: string, value: any): void {
    this.activeFilters.update(f => ({ ...f, [key]: value, page: 1 }));
    this.loadProducts();
  }

  onPriceChange(event: Event): void {
    this.maxPrice.set(parseInt((event.target as HTMLInputElement).value));
    this.setFilter('maxPrice', this.maxPrice());
  }

  goToPage(page: number): void {
    this.activeFilters.update(f => ({ ...f, page }));
    this.loadProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  clearFilters(): void {
    this.activeFilters.set({ page: 1, limit: 12, sortBy: 'newest' });
    this.maxPrice.set(5000);
    this.loadProducts();
  }
}
