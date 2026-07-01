import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="page-container py-8">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">My Wishlist</h1>
            <p class="text-sm text-gray-500 mt-1">{{wishlistProducts().length}} {{wishlistProducts().length === 1 ? 'item' : 'items'}} saved</p>
          </div>
          @if (wishlistProducts().length > 0) {
            <button (click)="clearWishlist()" class="btn-ghost text-sm text-error flex items-center gap-1">
              <span class="material-icons text-lg">delete_sweep</span>
              Clear All
            </button>
          }
        </div>

        @if (wishlistProducts().length === 0) {
          <div class="card p-16 text-center">
            <div class="w-20 h-20 mx-auto rounded-full bg-error/5 flex items-center justify-center mb-6">
              <span class="material-icons text-4xl text-error/40">favorite_border</span>
            </div>
            <h2 class="text-xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p class="text-gray-500 mb-8 max-w-md mx-auto">Save your favorite items here and never miss a deal. Browse our collection and tap the heart icon to add items.</p>
            <a routerLink="/shop" class="btn-primary">Browse Products</a>
          </div>
        } @else {
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            @for (product of wishlistProducts(); track product.id) {
              <div class="group card overflow-hidden">
                <div class="relative aspect-square overflow-hidden bg-gray-50">
                  <a [routerLink]="['/product', product.slug]">
                    <img [src]="product.thumbnail" [alt]="product.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
                  </a>
                  @if (product.discountPercentage) {
                    <span class="badge-sale">-{{product.discountPercentage}}%</span>
                  }
                  <button (click)="removeFromWishlist(product.id)" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm text-error hover:bg-white transition-all">
                    <span class="material-icons text-lg">favorite</span>
                  </button>
                  <div class="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button (click)="addToCart(product)" class="w-full py-2.5 rounded-xl bg-white text-gray-900 text-sm font-semibold hover:bg-gray-100 transition-all shadow-lg">Add to Cart</button>
                  </div>
                </div>
                <div class="p-4">
                  <p class="text-xs text-gray-500 font-medium uppercase tracking-wider">{{product.brand}}</p>
                  <a [routerLink]="['/product', product.slug]" class="block mt-1">
                    <h3 class="text-sm font-semibold text-gray-900 group-hover:text-primary transition-all line-clamp-2">{{product.name}}</h3>
                  </a>
                  <div class="flex items-center gap-2 mt-2">
                    <span class="text-lg font-bold text-gray-900">{{(product.salePrice || product.price) | currency}}</span>
                    @if (product.salePrice) {
                      <span class="text-sm text-gray-400 line-through">{{product.price | currency}}</span>
                    }
                  </div>
                  @if (product.stock > 0 && product.stock <= 5) {
                    <p class="text-xs text-warning mt-1">Only {{product.stock}} left</p>
                  } @else if (product.stock === 0) {
                    <p class="text-xs text-error mt-1">Out of stock</p>
                  }
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export default class WishlistComponent implements OnInit {
  private wishlistService = inject(WishlistService);
  private cartService = inject(CartService);

  wishlistProducts = signal<Product[]>([]);

  ngOnInit(): void {
    this.loadWishlist();
  }

  private loadWishlist(): void {
    this.wishlistService.getWishlistProducts().subscribe(products => this.wishlistProducts.set(products));
  }

  removeFromWishlist(productId: string): void {
    this.wishlistService.remove(productId);
    this.wishlistProducts.set(this.wishlistProducts().filter(p => p.id !== productId));
  }

  addToCart(product: Product): void {
    this.cartService.addItem({
      productId: product.id,
      name: product.name,
      image: product.thumbnail,
      price: product.salePrice || product.price,
      quantity: 1,
      maxQuantity: product.stock,
    });
  }

  clearWishlist(): void {
    for (const product of this.wishlistProducts()) {
      this.wishlistService.remove(product.id);
    }
    this.wishlistProducts.set([]);
  }
}
