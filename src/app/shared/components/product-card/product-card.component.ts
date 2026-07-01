import { Component, input, output, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, NgClass } from '@angular/common';
import { Product } from '../../../models/product.model';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, NgClass],
  template: `
    <div class="group card overflow-hidden">
      <!-- Image -->
      <div class="relative aspect-square overflow-hidden bg-gray-50">
        <a [routerLink]="['/product', product().slug]">
          <img [src]="product().thumbnail" [alt]="product().name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy">
        </a>
        <!-- Badges -->
        @if (product().discountPercentage) {
          <span class="badge-sale">-{{product().discountPercentage}}%</span>
        }
        @if (product().isNew && !product().discountPercentage) {
          <span class="badge-new">New</span>
        }
        @if (product().isBestSeller && !product().discountPercentage && !product().isNew) {
          <span class="badge-best">Best Seller</span>
        }
        <!-- Actions -->
        <div class="absolute top-3 right-3 flex flex-col gap-2">
          <button (click)="toggleWishlist()" class="w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm hover:bg-white transition-all" [ngClass]="{'text-error': isInWishlist, 'text-gray-400': !isInWishlist}">
            <span class="material-icons text-lg">{{isInWishlist ? 'favorite' : 'favorite_border'}}</span>
          </button>
          <button (click)="quickView.emit(product())" class="w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm hover:bg-white transition-all text-gray-400">
            <span class="material-icons text-lg">visibility</span>
          </button>
        </div>
        <!-- Add to Cart Overlay -->
        <div class="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button (click)="addToCart()" class="w-full py-2.5 rounded-xl bg-white text-gray-900 text-sm font-semibold hover:bg-gray-100 transition-all shadow-lg">Add to Cart</button>
        </div>
      </div>
      <!-- Info -->
      <div class="p-4">
        <p class="text-xs text-gray-500 font-medium uppercase tracking-wider">{{product().brand}}</p>
        <a [routerLink]="['/product', product().slug]" class="block mt-1">
          <h3 class="text-sm font-semibold text-gray-900 group-hover:text-primary transition-all line-clamp-2">{{product().name}}</h3>
        </a>
        <!-- Rating -->
        <div class="flex items-center gap-1 mt-2">
          @for (star of [1,2,3,4,5]; track star) {
            <span class="material-icons text-sm" [ngClass]="star <= Math.floor(product().rating) ? 'text-warning' : 'text-gray-200'">star</span>
          }
          <span class="text-xs text-gray-500 ml-1">({{product().reviewCount}})</span>
        </div>
        <!-- Price -->
        <div class="flex items-center gap-2 mt-2">
          <span class="text-lg font-bold text-gray-900">{{(product().salePrice || product().price) | currency}}</span>
          @if (product().salePrice) {
            <span class="text-sm text-gray-400 line-through">{{product().price | currency}}</span>
          }
        </div>
        <!-- Stock -->
        @if (product().stock > 0 && product().stock <= 5) {
          <p class="text-xs text-warning mt-1">Only {{product().stock}} left</p>
        } @else if (product().stock === 0) {
          <p class="text-xs text-error mt-1">Out of stock</p>
        }
        <!-- Color Options -->
        @if (product().colors.length > 0) {
          <div class="flex gap-1.5 mt-3">
            @for (color of product().colors.slice(0, 5); track color.name) {
              <div class="w-4 h-4 rounded-full border-2 border-white shadow-sm" [style.background]="color.hex" [title]="color.name"></div>
            }
            @if (product().colors.length > 5) {
              <span class="text-xs text-gray-400 ml-1">+{{product().colors.length - 5}}</span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export class ProductCardComponent {
  Math = Math;
  product = input.required<Product>();
  quickView = output<Product>();
  private cart = inject(CartService);
  private wishlist = inject(WishlistService);
  isInWishlist = false;

  ngOnInit(): void {
    this.isInWishlist = this.wishlist.isInWishlist(this.product().id);
  }

  toggleWishlist(): void {
    this.wishlist.toggle(this.product().id);
    this.isInWishlist = this.wishlist.isInWishlist(this.product().id);
  }

  addToCart(): void {
    this.cart.addItem({
      productId: this.product().id,
      name: this.product().name,
      image: this.product().thumbnail,
      price: this.product().salePrice || this.product().price,
      quantity: 1,
      maxQuantity: this.product().stock,
    });
  }
}
