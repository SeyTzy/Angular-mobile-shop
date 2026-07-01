import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe, NgClass } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/product.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, NgClass],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="page-container py-8">
        <div class="mb-8">
          <h1 class="text-2xl font-bold text-gray-900">Order History</h1>
          <p class="text-sm text-gray-500 mt-1">Track and manage your orders</p>
        </div>

        <!-- Status Filter -->
        <div class="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button (click)="statusFilter.set('all')" class="px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap" [ngClass]="statusFilter() === 'all' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'">
            All ({{filteredOrders.length}})
          </button>
          @for (status of statuses; track status.value) {
            <button (click)="statusFilter.set(status.value)" class="px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap" [ngClass]="statusFilter() === status.value ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'">
              {{status.label}} ({{statusCounts[status.value] || 0}})
            </button>
          }
        </div>

        @if (filteredOrders.length === 0) {
          <div class="card p-16 text-center">
            <div class="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-6">
              <span class="material-icons text-4xl text-gray-400">receipt_long</span>
            </div>
            <h2 class="text-xl font-bold text-gray-900 mb-2">No orders found</h2>
            <p class="text-gray-500 mb-8">You haven't placed any orders yet. Start shopping to see your order history here.</p>
            <a routerLink="/shop" class="btn-primary">Start Shopping</a>
          </div>
        } @else {
          <div class="space-y-4">
            @for (order of filteredOrders; track order.id) {
              <div class="card overflow-hidden">
                <!-- Header -->
                <div class="p-5 cursor-pointer select-none" (click)="toggleOrder(order.id)">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-center gap-4">
                      <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span class="material-icons text-primary">receipt</span>
                      </div>
                      <div>
                        <p class="text-sm font-semibold text-gray-900">{{order.id}}</p>
                        <p class="text-xs text-gray-500">{{order.createdAt | date:'EEEE, MMMM d, y'}}</p>
                        <p class="text-xs text-gray-400">{{order.items.length}} {{order.items.length === 1 ? 'item' : 'items'}}</p>
                      </div>
                    </div>
                    <div class="flex items-center gap-3 ml-16 sm:ml-0">
                      <span class="text-lg font-bold text-gray-900">{{order.total | currency}}</span>
                      <span class="status-badge" [ngClass]="'status-' + order.status">{{order.status}}</span>
                      <span class="material-icons text-gray-400 transition-transform flex-shrink-0" [ngClass]="{'rotate-180': expandedOrder() === order.id}">expand_more</span>
                    </div>
                  </div>
                </div>

                <!-- Expanded Details -->
                @if (expandedOrder() === order.id) {
                  <div class="border-t border-gray-100">
                    <!-- Items -->
                    <div class="p-5 space-y-3">
                      @for (item of order.items; track item.productId) {
                        <div class="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                          <img [src]="item.image" [alt]="item.name" class="w-14 h-14 rounded-lg object-cover bg-white flex-shrink-0">
                          <div class="flex-1 min-w-0">
                            <p class="text-sm font-medium text-gray-900 truncate">{{item.name}}</p>
                            <div class="flex items-center gap-2 mt-0.5">
                              @if (item.color) {
                                <span class="text-xs text-gray-500">{{item.color}}</span>
                              }
                              @if (item.storage) {
                                <span class="text-xs text-gray-500">{{item.storage}}</span>
                              }
                            </div>
                            <p class="text-xs text-gray-500 mt-0.5">Qty: {{item.quantity}}</p>
                          </div>
                          <p class="text-sm font-semibold text-gray-900 whitespace-nowrap">{{item.price * item.quantity | currency}}</p>
                        </div>
                      }
                    </div>

                    <!-- Summary -->
                    <div class="px-5 pb-5">
                      <div class="rounded-xl bg-gray-50 p-4 space-y-1.5 text-sm">
                        <div class="flex justify-between"><span class="text-gray-500">Subtotal</span><span class="font-medium text-gray-900">{{order.subtotal | currency}}</span></div>
                        @if (order.shipping > 0) {
                          <div class="flex justify-between"><span class="text-gray-500">Shipping</span><span class="font-medium text-gray-900">{{order.shipping | currency}}</span></div>
                        } @else {
                          <div class="flex justify-between"><span class="text-gray-500">Shipping</span><span class="font-medium text-success">Free</span></div>
                        }
                        <div class="flex justify-between"><span class="text-gray-500">Tax</span><span class="font-medium text-gray-900">{{order.tax | currency}}</span></div>
                        @if (order.discount > 0) {
                          <div class="flex justify-between"><span class="text-gray-500">Discount</span><span class="font-medium text-success">-{{order.discount | currency}}</span></div>
                        }
                        <hr class="my-1.5">
                        <div class="flex justify-between"><span class="font-semibold text-gray-900">Total</span><span class="font-bold text-gray-900">{{order.total | currency}}</span></div>
                      </div>
                    </div>

                    <!-- Footer -->
                    <div class="px-5 pb-5 flex flex-wrap items-center justify-between gap-3">
                      <div class="text-xs text-gray-500 space-y-1">
                        <p>Payment: {{order.paymentMethod}}</p>
                        <p>Shipping: {{order.shippingAddress.street}}, {{order.shippingAddress.city}}</p>
                        @if (order.trackingNumber) {
                          <p>Tracking: <span class="font-medium text-gray-700">{{order.trackingNumber}}</span></p>
                        }
                      </div>
                      <div class="flex gap-2">
                        @if (order.trackingNumber) {
                          <button class="btn-ghost text-xs">Track Order</button>
                        }
                        <a [routerLink]="['/orders', order.id]" class="btn-primary text-xs">View Details</a>
                      </div>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    :host { display: contents; }
    .status-badge { @apply px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize; }
    .status-pending { @apply bg-warning/10 text-warning; }
    .status-confirmed { @apply bg-info/10 text-info; }
    .status-processing { @apply bg-primary/10 text-primary; }
    .status-shipped { @apply bg-accent/10 text-accent; }
    .status-delivered { @apply bg-success/10 text-success; }
    .status-cancelled { @apply bg-error/10 text-error; }
    .status-returned { @apply bg-gray-100 text-gray-600; }
  `]
})
export default class OrdersComponent implements OnInit {
  private orderService = inject(OrderService);

  orders = signal<Order[]>([]);
  statusFilter = signal<string>('all');
  expandedOrder = signal<string | null>(null);

  statuses = [
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'returned', label: 'Returned' },
  ];

  get statusCounts(): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const o of this.orders()) {
      counts[o.status] = (counts[o.status] || 0) + 1;
    }
    return counts;
  }

  get filteredOrders(): Order[] {
    if (this.statusFilter() === 'all') return this.orders();
    return this.orders().filter(o => o.status === this.statusFilter());
  }

  ngOnInit(): void {
    this.orderService.getOrders().subscribe(orders => this.orders.set(orders));
  }

  toggleOrder(id: string): void {
    this.expandedOrder.set(this.expandedOrder() === id ? null : id);
  }
}
