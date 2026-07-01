import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CurrencyPipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Address } from '../../models/product.model';

type CheckoutStep = 'shipping' | 'payment' | 'review';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, NgClass, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 pt-24 pb-16">
      <div class="page-container">
        @if (cart.items().length === 0) {
          <div class="flex flex-col items-center justify-center text-center py-20">
            <div class="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
              <span class="material-icons text-4xl text-gray-400">shopping_cart</span>
            </div>
            <h1 class="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
            <p class="text-gray-500 mb-8">Add some items to your cart before checking out.</p>
            <a routerLink="/shop" class="btn-primary">Continue Shopping</a>
          </div>
        } @else {
          <!-- Progress Stepper -->
          <div class="mb-10">
            <div class="flex items-center justify-center gap-0 max-w-xl mx-auto">
              @for (step of steps; track step.key; let i = $index) {
                <div class="flex items-center">
                  <div class="flex flex-col items-center">
                    <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all" [ngClass]="{
                      'bg-primary text-white': currentStep() === step.key || isStepCompleted(step.key),
                      'bg-gray-200 text-gray-400': currentStep() !== step.key && !isStepCompleted(step.key)
                    }">
                      @if (isStepCompleted(step.key)) {
                        <span class="material-icons text-lg">check</span>
                      } @else {
                        {{ i + 1 }}
                      }
                    </div>
                    <span class="text-xs mt-1.5 font-medium" [ngClass]="currentStep() === step.key ? 'text-primary' : 'text-gray-400'">{{ step.label }}</span>
                  </div>
                  @if (i < steps.length - 1) {
                    <div class="w-16 md:w-24 h-0.5 mx-2 mb-6" [ngClass]="isStepCompleted(step.key) ? 'bg-primary' : 'bg-gray-200'"></div>
                  }
                </div>
              }
            </div>
          </div>

          <div class="grid lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2 space-y-6">
              @if (currentStep() === 'shipping') {
                <div class="card p-6">
                  <h2 class="text-lg font-semibold text-gray-900 mb-6">Shipping Address</h2>
                  <div class="grid md:grid-cols-2 gap-4">
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                      <input [(ngModel)]="shipping.fullName" name="shipName" type="text" required placeholder="John Doe" class="input-field">
                    </div>
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                      <input [(ngModel)]="shipping.phone" name="shipPhone" type="tel" required placeholder="+1 (555) 000-0000" class="input-field">
                    </div>
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 mb-1.5">Street Address</label>
                      <input [(ngModel)]="shipping.street" name="shipStreet" type="text" required placeholder="123 Main St, Apt 4B" class="input-field">
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                      <input [(ngModel)]="shipping.city" name="shipCity" type="text" required placeholder="New York" class="input-field">
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1.5">State</label>
                      <input [(ngModel)]="shipping.state" name="shipState" type="text" required placeholder="NY" class="input-field">
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1.5">ZIP Code</label>
                      <input [(ngModel)]="shipping.zipCode" name="shipZip" type="text" required placeholder="10001" class="input-field">
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
                      <input [(ngModel)]="shipping.country" name="shipCountry" type="text" required placeholder="United States" class="input-field">
                    </div>
                  </div>

                  <div class="mt-6">
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" [(ngModel)]="sameAsShipping" name="sameAsShipping" class="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary">
                      <span class="text-sm text-gray-700">Billing address is the same as shipping</span>
                    </label>
                  </div>

                  @if (!sameAsShipping()) {
                    <div class="mt-6 pt-6 border-t border-gray-100">
                      <h3 class="text-lg font-semibold text-gray-900 mb-4">Billing Address</h3>
                      <div class="grid md:grid-cols-2 gap-4">
                        <div class="md:col-span-2">
                          <label class="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                          <input [(ngModel)]="billing.fullName" name="billName" type="text" placeholder="John Doe" class="input-field">
                        </div>
                        <div class="md:col-span-2">
                          <label class="block text-sm font-medium text-gray-700 mb-1.5">Street Address</label>
                          <input [(ngModel)]="billing.street" name="billStreet" type="text" placeholder="456 Oak Ave" class="input-field">
                        </div>
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                          <input [(ngModel)]="billing.city" name="billCity" type="text" placeholder="New York" class="input-field">
                        </div>
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1.5">State</label>
                          <input [(ngModel)]="billing.state" name="billState" type="text" placeholder="NY" class="input-field">
                        </div>
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1.5">ZIP Code</label>
                          <input [(ngModel)]="billing.zipCode" name="billZip" type="text" placeholder="10001" class="input-field">
                        </div>
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
                          <input [(ngModel)]="billing.country" name="billCountry" type="text" placeholder="United States" class="input-field">
                        </div>
                      </div>
                    </div>
                  }

                  <div class="flex justify-end mt-6">
                    <button (click)="goToPayment()" class="btn-primary">Continue to Payment</button>
                  </div>
                </div>
              }

              @if (currentStep() === 'payment') {
                <div class="card p-6">
                  <h2 class="text-lg font-semibold text-gray-900 mb-6">Payment Method</h2>
                  <div class="space-y-3">
                    <label class="flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all" [ngClass]="paymentMethod() === 'card' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'">
                      <input type="radio" name="payment" value="card" [(ngModel)]="paymentMethod" class="w-4 h-4 text-primary focus:ring-primary">
                      <span class="material-icons text-2xl text-gray-600">credit_card</span>
                      <div>
                        <p class="text-sm font-semibold text-gray-900">Credit / Debit Card</p>
                        <p class="text-xs text-gray-500">Visa, Mastercard, Amex accepted</p>
                      </div>
                    </label>
                    <label class="flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all" [ngClass]="paymentMethod() === 'paypal' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'">
                      <input type="radio" name="payment" value="paypal" [(ngModel)]="paymentMethod" class="w-4 h-4 text-primary focus:ring-primary">
                      <span class="material-icons text-2xl text-[#00457C]">account_balance</span>
                      <div>
                        <p class="text-sm font-semibold text-gray-900">PayPal</p>
                        <p class="text-xs text-gray-500">Fast & secure online payments</p>
                      </div>
                    </label>
                  </div>

                  @if (paymentMethod() === 'card') {
                    <div class="mt-6 space-y-4">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
                        <input [(ngModel)]="cardNumber" name="cardNumber" type="text" placeholder="4242 4242 4242 4242" class="input-field">
                      </div>
                      <div class="grid grid-cols-2 gap-4">
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1.5">Expiry Date</label>
                          <input [(ngModel)]="cardExpiry" name="cardExpiry" type="text" placeholder="MM/YY" class="input-field">
                        </div>
                        <div>
                          <label class="block text-sm font-medium text-gray-700 mb-1.5">CVC</label>
                          <input [(ngModel)]="cardCvc" name="cardCvc" type="text" placeholder="123" class="input-field">
                        </div>
                      </div>
                    </div>
                  }

                  <div class="flex items-center justify-between mt-6">
                    <button (click)="currentStep.set('shipping')" class="btn-ghost text-sm flex items-center gap-1">
                      <span class="material-icons text-lg">arrow_back</span> Back to Shipping
                    </button>
                    <button (click)="goToReview()" class="btn-primary">Review Order</button>
                  </div>
                </div>
              }

              @if (currentStep() === 'review') {
                <div class="card p-6">
                  <h2 class="text-lg font-semibold text-gray-900 mb-6">Review Your Order</h2>

                  <div class="space-y-4">
                    <div class="p-4 rounded-xl bg-gray-50">
                      <div class="flex items-center justify-between mb-2">
                        <h3 class="text-sm font-semibold text-gray-900">Shipping Address</h3>
                        <button (click)="currentStep.set('shipping')" class="text-xs text-primary hover:text-primary-dark font-medium">Edit</button>
                      </div>
                      <p class="text-sm text-gray-600">{{ shipping.fullName }}<br>{{ shipping.street }}<br>{{ shipping.city }}, {{ shipping.state }} {{ shipping.zipCode }}<br>{{ shipping.country }}</p>
                    </div>

                    <div class="p-4 rounded-xl bg-gray-50">
                      <div class="flex items-center justify-between mb-2">
                        <h3 class="text-sm font-semibold text-gray-900">Billing Address</h3>
                        <button (click)="currentStep.set('shipping')" class="text-xs text-primary hover:text-primary-dark font-medium">Edit</button>
                      </div>
                      <p class="text-sm text-gray-600">
                        @if (sameAsShipping()) {
                          Same as shipping address
                        } @else {
                          {{ billing.fullName }}<br>{{ billing.street }}<br>{{ billing.city }}, {{ billing.state }} {{ billing.zipCode }}<br>{{ billing.country }}
                        }
                      </p>
                    </div>

                    <div class="p-4 rounded-xl bg-gray-50">
                      <div class="flex items-center justify-between mb-2">
                        <h3 class="text-sm font-semibold text-gray-900">Payment Method</h3>
                        <button (click)="currentStep.set('payment')" class="text-xs text-primary hover:text-primary-dark font-medium">Edit</button>
                      </div>
                      <p class="text-sm text-gray-600">
                        @if (paymentMethod() === 'card') {
                          Credit/Debit Card ending in ****{{ cardNumber().slice(-4) || '4242' }}
                        } @else {
                          PayPal
                        }
                      </p>
                    </div>

                    <div class="p-4 rounded-xl bg-gray-50">
                      <div class="flex items-center justify-between mb-2">
                        <h3 class="text-sm font-semibold text-gray-900">Items ({{ cart.itemCount() }})</h3>
                      </div>
                      <div class="space-y-2">
                        @for (item of cart.items(); track item.productId) {
                          <div class="flex items-center justify-between text-sm">
                            <span class="text-gray-600 truncate max-w-[250px]">{{ item.name }} x{{ item.quantity }}</span>
                            <span class="font-medium text-gray-900">{{ item.price * item.quantity | currency }}</span>
                          </div>
                        }
                      </div>
                    </div>
                  </div>

                  @if (orderSuccess()) {
                    <div class="mt-6 p-6 rounded-xl bg-success/10 border border-success/20 text-center">
                      <div class="w-16 h-16 mx-auto rounded-full bg-success/20 flex items-center justify-center mb-3">
                        <span class="material-icons text-3xl text-success">check_circle</span>
                      </div>
                      <h3 class="text-lg font-semibold text-gray-900 mb-1">Order Placed Successfully!</h3>
                      <p class="text-sm text-gray-500 mb-4">Your order has been placed and is being processed.</p>
                      <a routerLink="/account/orders" class="btn-primary">View My Orders</a>
                    </div>
                  } @else {
                    <div class="flex items-center justify-between mt-6">
                      <button (click)="currentStep.set('payment')" class="btn-ghost text-sm flex items-center gap-1">
                        <span class="material-icons text-lg">arrow_back</span> Back to Payment
                      </button>
                      <button (click)="placeOrder()" [disabled]="placing()" class="btn-primary flex items-center justify-center gap-2">
                        @if (placing()) {
                          <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                        }
                        {{ placing() ? 'Placing Order...' : 'Place Order - ' + (total | currency) }}
                      </button>
                    </div>
                  }
                </div>
              }
            </div>

            <!-- Order Summary Sidebar -->
            <div class="lg:col-span-1">
              <div class="card p-6 space-y-4 sticky top-28">
                <h2 class="text-lg font-semibold text-gray-900">Order Summary</h2>
                <div class="space-y-3 max-h-60 overflow-y-auto">
                  @for (item of cart.items(); track item.productId) {
                    <div class="flex gap-3">
                      <img [src]="item.image" [alt]="item.name" class="w-14 h-14 rounded-lg object-cover bg-gray-100 shrink-0">
                      <div class="min-w-0 flex-1">
                        <p class="text-sm font-medium text-gray-900 truncate">{{ item.name }}</p>
                        @if (item.color || item.storage) {
                          <p class="text-xs text-gray-500">{{ item.color }}{{ item.color && item.storage ? ' / ' : '' }}{{ item.storage }}</p>
                        }
                        <div class="flex items-center justify-between mt-1">
                          <span class="text-xs text-gray-400">Qty: {{ item.quantity }}</span>
                          <span class="text-sm font-semibold">{{ item.price * item.quantity | currency }}</span>
                        </div>
                      </div>
                    </div>
                  }
                </div>
                <div class="border-t border-gray-100 pt-4 space-y-2 text-sm">
                  <div class="flex justify-between">
                    <span class="text-gray-600">Subtotal</span>
                    <span class="font-medium">{{ cart.subtotal() | currency }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Shipping</span>
                    <span class="font-medium" [class.text-success]="freeShipping">{{ freeShipping ? 'Free' : (shippingCost | currency) }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Tax (8%)</span>
                    <span class="font-medium">{{ tax | currency }}</span>
                  </div>
                  <div class="flex justify-between border-t border-gray-200 pt-2 text-base">
                    <span class="font-semibold">Total</span>
                    <span class="font-bold text-lg">{{ total | currency }}</span>
                  </div>
                </div>

                <div class="flex items-center gap-2 p-3 rounded-xl bg-gray-50 text-xs text-gray-500">
                  <span class="material-icons text-lg text-gray-400">security</span>
                  <span>Your payment info is secure and encrypted</span>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export default class CheckoutComponent {
  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  private authService = inject(AuthService);
  private router = inject(Router);

  protected cart = this.cartService;
  protected currentStep = signal<CheckoutStep>('shipping');
  protected sameAsShipping = signal(true);
  protected paymentMethod = signal<'card' | 'paypal'>('card');
  protected cardNumber = signal('');
  protected cardExpiry = signal('');
  protected cardCvc = signal('');
  protected placing = signal(false);
  protected orderSuccess = signal(false);

  protected readonly shippingCost = 9.99;

  protected shipping: Address = {
    id: '', fullName: '', phone: '', street: '', city: '', state: '', zipCode: '', country: 'United States', isDefault: false, type: 'shipping',
  };

  protected billing: Address = {
    id: '', fullName: '', phone: '', street: '', city: '', state: '', zipCode: '', country: 'United States', isDefault: false, type: 'billing',
  };

  protected readonly steps = [
    { key: 'shipping' as CheckoutStep, label: 'Shipping' },
    { key: 'payment' as CheckoutStep, label: 'Payment' },
    { key: 'review' as CheckoutStep, label: 'Review' },
  ];

  protected isStepCompleted(step: CheckoutStep): boolean {
    const order = ['shipping', 'payment', 'review'];
    const current = order.indexOf(this.currentStep());
    return order.indexOf(step) < current;
  }

  get freeShipping(): boolean {
    return this.cart.subtotal() >= 100;
  }

  get tax(): number {
    return +(this.cart.subtotal() * 0.08).toFixed(2);
  }

  get total(): number {
    const s = this.cart.subtotal();
    const ship = this.freeShipping ? 0 : this.shippingCost;
    return +(s + ship + this.tax).toFixed(2);
  }

  goToPayment(): void {
    if (!this.shipping.fullName || !this.shipping.street || !this.shipping.city || !this.shipping.state || !this.shipping.zipCode) return;
    this.currentStep.set('payment');
  }

  goToReview(): void {
    this.currentStep.set('review');
  }

  placeOrder(): void {
    this.placing.set(true);
    const user = this.authService.user();
    const billingAddr = this.sameAsShipping() ? { ...this.shipping, type: 'both' as const } : { ...this.billing, type: 'billing' as const };
    this.orderService.createOrder({
      userId: user?.id || 'guest',
      items: this.cart.items(),
      shippingAddress: { ...this.shipping, type: 'shipping' },
      billingAddress: billingAddr,
      paymentMethod: this.paymentMethod() === 'card' ? `card-****${this.cardNumber().slice(-4) || '4242'}` : 'paypal',
      subtotal: this.cart.subtotal(),
      shipping: this.freeShipping ? 0 : this.shippingCost,
      tax: this.tax,
      discount: 0,
      total: this.total,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    }).subscribe({
      next: () => {
        this.orderSuccess.set(true);
        this.placing.set(false);
        this.cart.clearCart();
      },
      error: () => {
        this.placing.set(false);
      },
    });
  }
}
