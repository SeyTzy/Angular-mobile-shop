import { Component, input, output, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, NgClass } from '@angular/common';
import { Product } from '../../../models/product.model';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, NgClass],
  template: `
    <div class="group card overflow-hidden flex flex-col h-full bg-white hover:border-gray-300 transition-all duration-300">
      <!-- Image Showcase -->
      <div class="relative aspect-square overflow-hidden bg-gradient-to-b from-slate-50 to-gray-100/60 p-5 flex items-center justify-center">
        <a [routerLink]="['/product', product().slug]" class="w-full h-full flex items-center justify-center">
          <img [src]="product().thumbnail" [alt]="product().name"
               class="max-h-full max-w-full object-contain drop-shadow-sm group-hover:scale-110 group-hover:drop-shadow-lg transition-all duration-500"
               loading="lazy">
        </a>

        <!-- Badges -->
        <div class="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          @if (product().discountPercentage) {
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-sm shadow-rose-500/20">
              -{{product().discountPercentage}}%
            </span>
          }
          @if (product().isNew && !product().discountPercentage) {
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-sm shadow-emerald-500/20">
              NEW
            </span>
          }
          @if (product().isBestSeller && !product().discountPercentage && !product().isNew) {
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm shadow-purple-500/20">
              BESTSELLER
            </span>
          }
        </div>

        <!-- Quick Action Buttons -->
        <div class="absolute top-3 right-3 flex flex-col gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300">
          <button (click)="toggleWishlist(); $event.stopPropagation()"
                  class="w-9 h-9 rounded-full bg-white/95 backdrop-blur shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition-all text-gray-400 hover:text-rose-500"
                  [ngClass]="{'!text-rose-500': isInWishlist}"
                  aria-label="Wishlist">
            <span class="material-icons text-lg">{{isInWishlist ? 'favorite' : 'favorite_border'}}</span>
          </button>
          <button (click)="quickView.emit(product()); $event.stopPropagation()"
                  class="w-9 h-9 rounded-full bg-white/95 backdrop-blur shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition-all text-gray-500 hover:text-primary"
                  aria-label="Quick View">
            <span class="material-icons text-lg">visibility</span>
          </button>
        </div>

        <!-- Add to Cart Floating Bar on Desktop -->
        <div class="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hidden sm:block">
          <button (click)="addToCart(); $event.stopPropagation()"
                  class="w-full py-2.5 px-4 rounded-xl bg-gray-900/90 hover:bg-gray-900 text-white text-xs font-semibold backdrop-blur shadow-lg flex items-center justify-center gap-2 hover:shadow-xl active:scale-[0.98] transition-all">
            <span class="material-icons text-sm">{{added() ? 'check' : 'shopping_bag'}}</span>
            <span>{{added() ? lang.t('product.added') : lang.t('product.add_to_cart')}}</span>
          </button>
        </div>
      </div>

      <!-- Content -->
      <div class="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <!-- Brand & Rating Row -->
          <div class="flex items-center justify-between gap-2 text-xs">
            <span class="font-bold text-primary tracking-wider uppercase text-[11px]">{{product().brand}}</span>
            <div class="flex items-center gap-1 text-gray-500">
              <span class="material-icons text-sm text-amber-400">star</span>
              <span class="font-bold text-gray-800 text-[11px]">{{product().rating.toFixed(1)}}</span>
              <span class="text-gray-400 text-[10px]">({{product().reviewCount}})</span>
            </div>
          </div>

          <!-- Product Title -->
          <a [routerLink]="['/product', product().slug]" class="block mt-1.5 group/title">
            <h3 class="text-sm font-semibold text-gray-900 group-hover/title:text-primary transition-colors line-clamp-2 leading-snug">
              {{product().name}}
            </h3>
          </a>
        </div>

        <!-- Color Swatches (if any) -->
        @if (product().colors.length > 0) {
          <div class="flex items-center gap-1.5">
            @for (color of product().colors.slice(0, 4); track color.name) {
              <span class="w-3.5 h-3.5 rounded-full ring-1 ring-gray-200 shadow-inner"
                    [style.background]="color.hex"
                    [title]="color.name"></span>
            }
            @if (product().colors.length > 4) {
              <span class="text-[10px] font-medium text-gray-400">+{{product().colors.length - 4}}</span>
            }
          </div>
        }

        <!-- Price & Mobile Action -->
        <div class="pt-2 border-t border-gray-100 flex items-center justify-between">
          <div class="flex flex-col">
            <div class="flex items-baseline gap-1.5">
              <span class="text-base sm:text-lg font-black text-gray-900">
                {{(product().salePrice || product().price) | currency}}
              </span>
              @if (product().salePrice) {
                <span class="text-xs text-gray-400 line-through font-medium">
                  {{product().price | currency}}
                </span>
              }
            </div>
            @if (product().stock > 0 && product().stock <= 5) {
              <span class="text-[10px] font-medium text-amber-600 flex items-center gap-0.5">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                Only {{product().stock}} left
              </span>
            } @else if (product().stock === 0) {
              <span class="text-[10px] font-medium text-rose-500">{{lang.t('product.out_of_stock')}}</span>
            }
          </div>

          <!-- Mobile Quick Add Button -->
          <button (click)="addToCart(); $event.stopPropagation()"
                  class="sm:hidden w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center hover:bg-primary active:scale-95 transition-all"
                  aria-label="Add to cart">
            <span class="material-icons text-sm">{{added() ? 'check' : 'shopping_bag'}}</span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export class ProductCardComponent {
  Math = Math;
  product = input.required<Product>();
  quickView = output<Product>();
  lang = inject(LanguageService);
  private cart = inject(CartService);
  private wishlist = inject(WishlistService);
  isInWishlist = false;
  added = signal(false);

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
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1500);
  }
}
