import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 pt-24 pb-16">
      <div class="page-container">
        @if (cart.items().length === 0) {
          <div class="flex flex-col items-center justify-center text-center py-20">
            <div class="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
              <span class="material-icons text-4xl text-gray-400">shopping_bag</span>
            </div>
            <h1 class="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
            <p class="text-gray-500 mb-8 max-w-md">Looks like you haven't added any items yet. Browse our collection and find something you love!</p>
            <a routerLink="/shop" class="btn-primary">Start Shopping</a>
          </div>
        } @else {
          <div class="flex items-center justify-between mb-8">
            <div>
              <h1 class="text-2xl font-bold text-gray-900">Shopping Cart</h1>
              <p class="text-gray-500 text-sm mt-1">{{ cart.itemCount() }} {{ cart.itemCount() === 1 ? 'item' : 'items' }} in your cart</p>
            </div>
            <button (click)="cart.clearCart()" class="text-sm text-error hover:text-error/80 font-medium flex items-center gap-1">
              <span class="material-icons text-lg">delete</span> Clear Cart
            </button>
          </div>

          <div class="grid lg:grid-cols-3 gap-8">
            <!-- Cart Items -->
            <div class="lg:col-span-2 space-y-4">
              @for (item of cart.items(); track item.productId + (item.color || '') + (item.storage || '')) {
                <div class="card p-4 md:p-6 flex flex-col sm:flex-row gap-4">
                  <img [src]="item.image" [alt]="item.name" class="w-full sm:w-28 h-28 rounded-xl object-cover bg-gray-100">
                  <div class="flex-1 min-w-0">
                    <div class="flex items-start justify-between gap-2">
                      <div>
                        <h3 class="font-semibold text-gray-900">{{ item.name }}</h3>
                        @if (item.color || item.storage) {
                          <p class="text-sm text-gray-500 mt-0.5">{{ item.color }}{{ item.color && item.storage ? ' / ' : '' }}{{ item.storage }}</p>
                        }
                      </div>
                      <p class="text-lg font-bold text-gray-900 whitespace-nowrap">{{ item.price * item.quantity | currency }}</p>
                    </div>
                    <div class="flex items-center justify-between mt-4">
                      <div class="flex items-center gap-2">
                        <button (click)="cart.updateQuantity(item.productId, item.quantity - 1, item.color, item.storage)" class="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-all" [disabled]="item.quantity <= 1">
                          <span class="material-icons text-lg">remove</span>
                        </button>
                        <span class="text-sm font-semibold w-8 text-center">{{ item.quantity }}</span>
                        <button (click)="cart.updateQuantity(item.productId, item.quantity + 1, item.color, item.storage)" class="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-all" [disabled]="item.quantity >= item.maxQuantity">
                          <span class="material-icons text-lg">add</span>
                        </button>
                      </div>
                      <button (click)="cart.removeItem(item.productId, item.color, item.storage)" class="text-gray-400 hover:text-error transition-all p-2">
                        <span class="material-icons">delete_outline</span>
                      </button>
                    </div>
                  </div>
                </div>
              }
            </div>

            <!-- Order Summary -->
            <div class="lg:col-span-1">
              <div class="card p-6 space-y-5 sticky top-28">
                <h2 class="text-lg font-semibold text-gray-900">Order Summary</h2>

                <!-- Coupon -->
                <div>
                  @if (couponApplied()) {
                    <div class="flex items-center justify-between p-3 rounded-xl bg-success/10 border border-success/20 mb-3">
                      <div class="flex items-center gap-2">
                        <span class="material-icons text-success text-lg">redeem</span>
                        <span class="text-sm font-medium text-success">{{ couponCode() }}</span>
                      </div>
                      <button (click)="removeCoupon()" class="text-success/60 hover:text-success">
                        <span class="material-icons text-lg">close</span>
                      </button>
                    </div>
                  }
                  <div class="flex gap-2">
                    <input
                      [(ngModel)]="couponCode"
                      type="text"
                      placeholder="Enter coupon code"
                      class="input-field flex-1 text-sm"
                      [disabled]="couponApplied()"
                    >
                    <button (click)="applyCoupon()" [disabled]="couponApplied() || !couponCode()" class="btn-primary text-sm px-4 whitespace-nowrap">Apply</button>
                  </div>
                  @if (couponError()) {
                    <p class="text-error text-xs mt-1">{{ couponError() }}</p>
                  }
                </div>

                <div class="space-y-3 border-t border-gray-100 pt-4">
                  <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-600">Subtotal</span>
                    <span class="font-medium text-gray-900">{{ cart.subtotal() | currency }}</span>
                  </div>
                  <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-600">Shipping</span>
                    <span class="font-medium" [class.text-gray-900]="!freeShipping" [class.text-success]="freeShipping">
                      @if (freeShipping) {
                        Free
                      } @else {
                        {{ shipping | currency }}
                      }
                    </span>
                  </div>
                  <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-600">Tax (8%)</span>
                    <span class="font-medium text-gray-900">{{ tax | currency }}</span>
                  </div>
                  @if (discount() > 0) {
                    <div class="flex items-center justify-between text-sm">
                      <span class="text-gray-600">Discount</span>
                      <span class="font-medium text-success">-{{ discount() | currency }}</span>
                    </div>
                  }
                  <div class="flex items-center justify-between pt-3 border-t border-gray-200">
                    <span class="text-base font-semibold text-gray-900">Total</span>
                    <span class="text-xl font-bold text-gray-900">{{ total | currency }}</span>
                  </div>
                </div>

                <a routerLink="/checkout" class="btn-primary w-full flex items-center justify-center gap-2">
                  Proceed to Checkout
                  <span class="material-icons text-lg">arrow_forward</span>
                </a>

                <a routerLink="/shop" class="btn-secondary w-full text-sm">Continue Shopping</a>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export default class CartComponent {
  protected cart = inject(CartService);

  protected couponCode = signal('');
  protected couponApplied = signal(false);
  protected couponError = signal('');
  protected discountPercent = 0;
  protected readonly shipping = 9.99;
  protected readonly freeShippingThreshold = 100;

  get freeShipping(): boolean {
    return this.cart.subtotal() >= this.freeShippingThreshold;
  }

  get tax(): number {
    return +(this.cart.subtotal() * 0.08).toFixed(2);
  }

  get total(): number {
    const subtotal = this.cart.subtotal();
    const shipping = this.freeShipping ? 0 : this.shipping;
    const discount = this.discount();
    return +(subtotal + shipping + this.tax - discount).toFixed(2);
  }

  protected discount = computed(() => {
    if (!this.couponApplied()) return 0;
    return +(this.cart.subtotal() * (this.discountPercent / 100)).toFixed(2);
  });

  applyCoupon(): void {
    const code = this.couponCode().trim().toUpperCase();
    if (!code) return;
    if (code === 'SAVE10') {
      this.discountPercent = 10;
      this.couponApplied.set(true);
      this.couponError.set('');
    } else if (code === 'FREESHIP') {
      this.discountPercent = 0;
      this.couponApplied.set(true);
      this.couponError.set('');
    } else {
      this.couponError.set('Invalid coupon code. Try SAVE10 or FREESHIP.');
    }
  }

  removeCoupon(): void {
    this.couponApplied.set(false);
    this.couponCode.set('');
    this.discountPercent = 0;
    this.couponError.set('');
  }
}
