import { Component, inject, signal, OnInit } from '@angular/core';
import { CurrencyPipe, NgClass } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CurrencyPipe, NgClass],
  template: `
    <div>
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Products</h1>
          <p class="text-sm text-gray-500 mt-1">{{filteredProducts.length}} {{filteredProducts.length === 1 ? 'product' : 'products'}} found</p>
        </div>
        <button class="btn-primary flex items-center gap-2 self-start">
          <span class="material-icons text-lg">add</span>
          Add Product
        </button>
      </div>

      <!-- Search & Filter -->
      <div class="flex flex-col sm:flex-row gap-3 mb-6">
        <div class="flex-1 relative">
          <span class="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
          <input type="text" [value]="searchQuery()" (input)="searchQuery.set($any($event.target).value)" placeholder="Search products by name, brand, or category..." class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all">
        </div>
        <select [value]="categoryFilter()" (change)="categoryFilter.set($any($event.target).value)" class="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:border-primary transition-all">
          <option value="all">All Categories</option>
          @for (cat of categories; track cat) {
            <option [value]="cat">{{cat}}</option>
          }
        </select>
        <select [value]="stockFilter()" (change)="stockFilter.set($any($event.target).value)" class="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:border-primary transition-all">
          <option value="all">All Stock</option>
          <option value="in-stock">In Stock</option>
          <option value="low-stock">Low Stock (≤5)</option>
          <option value="out-of-stock">Out of Stock</option>
        </select>
      </div>

      <!-- Table -->
      <div class="card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-100">
                <th class="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wider">Product</th>
                <th class="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wider">Brand</th>
                <th class="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wider">Category</th>
                <th class="text-right px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wider">Price</th>
                <th class="text-right px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wider">Stock</th>
                <th class="text-center px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wider">Status</th>
                <th class="text-right px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              @for (product of filteredProducts; track product.id) {
                <tr class="hover:bg-gray-50/50 transition-all">
                  <td class="px-4 py-3">
                    <div class="flex items-center gap-3">
                      <img [src]="product.thumbnail" [alt]="product.name" class="w-10 h-10 rounded-lg object-cover bg-gray-100 flex-shrink-0">
                      <div class="min-w-0">
                        <p class="text-sm font-medium text-gray-900 truncate max-w-[200px]">{{product.name}}</p>
                        <p class="text-xs text-gray-400 truncate max-w-[200px]">{{product.shortDescription}}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-4 py-3">
                    <span class="text-sm text-gray-700">{{product.brand}}</span>
                  </td>
                  <td class="px-4 py-3">
                    <span class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">{{product.category}}</span>
                  </td>
                  <td class="px-4 py-3 text-right">
                    <div>
                      <span class="text-sm font-semibold text-gray-900">{{(product.salePrice || product.price) | currency}}</span>
                      @if (product.salePrice) {
                        <span class="text-xs text-gray-400 line-through ml-1">{{product.price | currency}}</span>
                      }
                    </div>
                  </td>
                  <td class="px-4 py-3 text-right">
                    <span class="text-sm font-medium" [ngClass]="{'text-error': product.stock === 0, 'text-warning': product.stock > 0 && product.stock <= 5, 'text-success': product.stock > 5}">{{product.stock}}</span>
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span class="inline-flex items-center gap-1.5">
                      <span class="w-1.5 h-1.5 rounded-full" [ngClass]="product.stock > 0 ? 'bg-success' : 'bg-error'"></span>
                      <span class="text-xs font-medium" [ngClass]="product.stock > 0 ? 'text-success' : 'text-error'">{{product.stock > 0 ? 'Active' : 'Inactive'}}</span>
                    </span>
                  </td>
                  <td class="px-4 py-3 text-right">
                    <div class="flex items-center justify-end gap-1">
                      <button class="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-primary transition-all" title="Edit">
                        <span class="material-icons text-lg">edit</span>
                      </button>
                      <button class="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-error transition-all" title="Delete">
                        <span class="material-icons text-lg">delete</span>
                      </button>
                      <button class="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-primary transition-all" title="Duplicate">
                        <span class="material-icons text-lg">content_copy</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        @if (filteredProducts.length === 0) {
          <div class="text-center py-16">
            <span class="material-icons text-5xl text-gray-300 mb-3">inventory_2</span>
            <p class="text-gray-500 font-medium">No products match your filters</p>
            <button (click)="resetFilters()" class="btn-ghost text-sm mt-2">Clear Filters</button>
          </div>
        }
      </div>

      <!-- Footer -->
      @if (filteredProducts.length > 0) {
        <div class="flex items-center justify-between mt-4 text-sm text-gray-500">
          <p>Showing {{filteredProducts.length}} of {{products().length}} products</p>
          <div class="flex items-center gap-2">
            <span class="text-gray-400">Rows per page:</span>
            <select class="border border-gray-200 rounded-lg px-2 py-1 text-sm">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export default class AdminProductsComponent implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  searchQuery = signal<string>('');
  categoryFilter = signal<string>('all');
  stockFilter = signal<string>('all');

  categories = ['smartphones', 'tablets', 'smartwatches', 'earbuds', 'chargers', 'cases', 'screen-protectors', 'powerbanks', 'accessories'];

  get filteredProducts(): Product[] {
    let result = this.products();

    const search = this.searchQuery().toLowerCase().trim();
    if (search) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(search) ||
        p.brand.toLowerCase().includes(search) ||
        p.category.toLowerCase().includes(search)
      );
    }

    if (this.categoryFilter() !== 'all') {
      result = result.filter(p => p.category === this.categoryFilter());
    }

    switch (this.stockFilter()) {
      case 'in-stock': result = result.filter(p => p.stock > 0); break;
      case 'low-stock': result = result.filter(p => p.stock > 0 && p.stock <= 5); break;
      case 'out-of-stock': result = result.filter(p => p.stock === 0); break;
    }

    return result;
  }

  ngOnInit(): void {
    this.productService.getProducts({ limit: 100 }).subscribe(res => this.products.set(res.data));
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.categoryFilter.set('all');
    this.stockFilter.set('all');
  }
}
