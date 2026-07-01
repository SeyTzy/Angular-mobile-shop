import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, NgClass } from '@angular/common';
import { CartService } from '../../../services/cart.service';
import { AppStore } from '../../../stores/app.store';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, NgClass],
  template: `
    <!-- Overlay -->
    @if (store.cartDrawerOpen()) {
      <div class="fixed inset-0 bg-black/50 z-50 transition-opacity" (click)="store.toggleCartDrawer()"></div>
    }
    <!-- Drawer -->
    <div class="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 transform transition-transform duration-300 shadow-2xl" [ngClass]="store.cartDrawerOpen() ? 'translate-x-0' : 'translate-x-full'">
      <div class="flex flex-col h-full">
        <div class="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 class="text-lg font-semibold">Shopping Cart ({{cart.itemCount()}})</h2>
          <button (click)="store.toggleCartDrawer()" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-all">
            <span class="material-icons text-gray-500">close</span>
          </button>
        </div>
        @if (cart.items().length === 0) {
          <div class="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div class="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <span class="material-icons text-3xl text-gray-400">shopping_bag</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-1">Your cart is empty</h3>
            <p class="text-sm text-gray-500 mb-6">Looks like you haven't added any items yet.</p>
            <a routerLink="/shop" (click)="store.toggleCartDrawer()" class="btn-primary">Start Shopping</a>
          </div>
        } @else {
          <div class="flex-1 overflow-y-auto p-6 space-y-4">
            @for (item of cart.items(); track item.productId) {
              <div class="flex gap-4 p-3 rounded-xl bg-gray-50">
                <img [src]="item.image" [alt]="item.name" class="w-20 h-20 rounded-lg object-cover bg-white">
                <div class="flex-1 min-w-0">
                  <h4 class="text-sm font-medium text-gray-900 truncate">{{item.name}}</h4>
                  @if (item.color || item.storage) {
                    <p class="text-xs text-gray-500 mt-0.5">{{item.color}}{{item.color && item.storage ? ' / ' : ''}}{{item.storage}}</p>
                  }
                  <div class="flex items-center justify-between mt-2">
                    <div class="flex items-center gap-2">
                      <button (click)="cart.updateQuantity(item.productId, item.quantity - 1, item.color, item.storage)" class="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-sm">-</button>
                      <span class="text-sm font-medium w-6 text-center">{{item.quantity}}</span>
                      <button (click)="cart.updateQuantity(item.productId, item.quantity + 1, item.color, item.storage)" class="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-sm">+</button>
                    </div>
                    <p class="text-sm font-semibold">{{item.price * item.quantity | currency}}</p>
                  </div>
                </div>
                <button (click)="cart.removeItem(item.productId, item.color, item.storage)" class="self-start text-gray-400 hover:text-error transition-all">
                  <span class="material-icons text-lg">close</span>
                </button>
              </div>
            }
          </div>
          <div class="border-t border-gray-100 p-6 space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-600">Subtotal</span>
              <span class="text-lg font-bold">{{cart.subtotal() | currency}}</span>
            </div>
            <p class="text-xs text-gray-500">Shipping & taxes calculated at checkout</p>
            <a routerLink="/checkout" (click)="store.toggleCartDrawer()" class="btn-primary w-full">Checkout</a>
            <button (click)="store.toggleCartDrawer()" routerLink="/cart" class="btn-secondary w-full">View Cart</button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export class CartDrawerComponent {
  cart = inject(CartService);
  store = inject(AppStore);
}
