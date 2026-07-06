import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';
import { WishlistService } from '../../services/wishlist.service';
import { ProductService } from '../../services/product.service';
import { Order, Product } from '../../models/product.model';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, NgClass, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="page-container py-8">
        <div class="flex items-center gap-3 mb-8">
          <span class="material-icons text-3xl text-primary">account_circle</span>
          <div>
            <h1 class="text-2xl font-bold text-gray-900">My Account</h1>
            <p class="text-sm text-gray-500">Manage your profile, orders, and preferences</p>
          </div>
        </div>

        <!-- Tabs -->
        <div class="flex gap-1 mb-8 bg-white rounded-2xl p-1.5 shadow-sm border border-gray-100 overflow-x-auto">
          @for (tab of tabs; track tab.id) {
            <button (click)="activeTab.set(tab.id)" class="flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl whitespace-nowrap transition-all" [ngClass]="activeTab() === tab.id ? 'bg-primary text-white shadow-md' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'">
              <span class="material-icons text-lg">{{tab.icon}}</span>
              {{tab.label}}
            </button>
          }
        </div>

        <!-- Profile Tab -->
        @if (activeTab() === 'profile') {
          <div class="grid lg:grid-cols-3 gap-6">
            <div class="lg:col-span-1">
              <div class="card p-6 text-center">
                <div class="relative w-24 h-24 mx-auto mb-4">
                  @if (user()?.avatar) {
                    <img [src]="user()?.avatar" alt="Avatar" class="w-24 h-24 rounded-full object-cover">
                  } @else {
                    <div class="w-24 h-24 rounded-full gradient-bg flex items-center justify-center text-white text-3xl font-bold">
                      {{getInitials()}}
                    </div>
                  }
                  <button (click)="fileInput.click()" class="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all cursor-pointer" [disabled]="uploading()" title="Change photo">
                    @if (uploading()) {
                      <svg class="animate-spin h-4 w-4 text-primary" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                    } @else {
                      <span class="material-icons text-sm text-gray-600">photo_camera</span>
                    }
                  </button>
                </div>
                <input #fileInput type="file" accept="image/*" hidden (change)="onFileSelected($event)">

                <h2 class="text-xl font-bold text-gray-900">{{user()?.firstName}} {{user()?.lastName}}</h2>
                <p class="text-sm text-gray-500 mt-1">{{user()?.email}}</p>
                @if (user()?.phone) {
                  <p class="text-sm text-gray-500">{{user()?.phone}}</p>
                }
                <p class="text-xs text-gray-400 mt-3 capitalize">Role: {{user()?.role}}</p>
                <hr class="my-4">
                <button (click)="openEditModal()" class="btn-ghost text-sm w-full">Edit Profile</button>
              </div>
            </div>
            <div class="lg:col-span-2">
              <div class="card p-6">
                <h3 class="font-semibold text-gray-900 mb-4">Account Details</h3>
                <div class="grid sm:grid-cols-2 gap-4">
                  @for (detail of profileDetails; track detail.label) {
                    <div class="p-4 rounded-xl bg-gray-50">
                      <p class="text-xs text-gray-500 font-medium uppercase tracking-wider">{{detail.label}}</p>
                      <p class="text-sm font-semibold text-gray-900 mt-1">{{detail.value || 'Not set'}}</p>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        }

        <!-- Orders Tab -->
        @if (activeTab() === 'orders') {
          <div class="card p-6">
            <h3 class="font-semibold text-gray-900 mb-4">Order History</h3>
            @if (orders().length === 0) {
              <div class="text-center py-12">
                <span class="material-icons text-5xl text-gray-300 mb-3">receipt_long</span>
                <p class="text-gray-500 font-medium">No orders yet</p>
                <a routerLink="/shop" class="btn-primary inline-flex mt-4 text-sm">Start Shopping</a>
              </div>
            } @else {
              <div class="space-y-4">
                @for (order of orders(); track order.id) {
                  <div class="p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-all cursor-pointer" (click)="toggleOrder(order.id)">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-4">
                        <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <span class="material-icons text-primary">receipt</span>
                        </div>
                        <div>
                          <p class="text-sm font-semibold text-gray-900">{{order.id}}</p>
                          <p class="text-xs text-gray-500">{{order.createdAt | date:'mediumDate'}}</p>
                        </div>
                      </div>
                      <div class="flex items-center gap-4">
                        <span class="text-sm font-bold text-gray-900">{{order.total | currency}}</span>
                        <span class="status-badge" [ngClass]="'status-' + order.status">{{order.status}}</span>
                        <span class="material-icons text-gray-400 transition-transform" [ngClass]="{'rotate-180': expandedOrder() === order.id}">expand_more</span>
                      </div>
                    </div>
                    @if (expandedOrder() === order.id) {
                      <div class="mt-4 pt-4 border-t border-gray-100">
                        <div class="space-y-3">
                          @for (item of order.items; track item.productId) {
                            <div class="flex items-center gap-3">
                              <img [src]="item.image" [alt]="item.name" class="w-12 h-12 rounded-lg object-cover bg-gray-100">
                              <div class="flex-1 min-w-0">
                                <p class="text-sm font-medium text-gray-900 truncate">{{item.name}}</p>
                                <p class="text-xs text-gray-500">Qty: {{item.quantity}} × {{item.price | currency}}</p>
                              </div>
                              <p class="text-sm font-semibold text-gray-900">{{item.price * item.quantity | currency}}</p>
                            </div>
                          }
                        </div>
                        <div class="mt-4 flex items-center justify-between text-sm">
                          <div>
                            <p class="text-gray-500">Shipping to: <span class="text-gray-700">{{order.shippingAddress.street}}, {{order.shippingAddress.city}}</span></p>
                            <p class="text-gray-500 mt-1">Payment: <span class="text-gray-700">{{order.paymentMethod}}</span></p>
                          </div>
                          <a [routerLink]="['/orders', order.id]" class="btn-ghost text-xs">View Details</a>
                        </div>
                      </div>
                    }
                  </div>
                }
              </div>
            }
          </div>
        }

        <!-- Wishlist Tab -->
        @if (activeTab() === 'wishlist') {
          <div class="card p-6">
            <h3 class="font-semibold text-gray-900 mb-4">My Wishlist</h3>
            @if (wishlistProducts().length === 0) {
              <div class="text-center py-12">
                <span class="material-icons text-5xl text-gray-300 mb-3">favorite_border</span>
                <p class="text-gray-500 font-medium">Your wishlist is empty</p>
                <a routerLink="/shop" class="btn-primary inline-flex mt-4 text-sm">Browse Products</a>
              </div>
            } @else {
              <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                @for (product of wishlistProducts(); track product.id) {
                  <div class="group relative rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-all">
                    <div class="aspect-square bg-gray-50">
                      <img [src]="product.thumbnail" [alt]="product.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    </div>
                    <button (click)="removeFromWishlist(product.id)" class="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm text-error">
                      <span class="material-icons text-lg">favorite</span>
                    </button>
                    <div class="p-3">
                      <p class="text-xs text-gray-500 font-medium">{{product.brand}}</p>
                      <p class="text-sm font-semibold text-gray-900 mt-1 line-clamp-2">{{product.name}}</p>
                      <p class="text-sm font-bold text-primary mt-2">{{(product.salePrice || product.price) | currency}}</p>
                      @if (product.salePrice) {
                        <p class="text-xs text-gray-400 line-through">{{product.price | currency}}</p>
                      }
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        }

        <!-- Addresses Tab -->
        @if (activeTab() === 'addresses') {
          <div class="card p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="font-semibold text-gray-900">Saved Addresses</h3>
              <button class="btn-primary text-sm">Add Address</button>
            </div>
            @if (addresses().length === 0) {
              <div class="text-center py-12">
                <span class="material-icons text-5xl text-gray-300 mb-3">location_off</span>
                <p class="text-gray-500 font-medium">No addresses saved yet</p>
                <button class="btn-primary inline-flex mt-4 text-sm">Add an Address</button>
              </div>
            } @else {
              <div class="grid sm:grid-cols-2 gap-4">
                @for (addr of addresses(); track addr.id) {
                  <div class="p-4 rounded-xl border border-gray-100 relative">
                    @if (addr.isDefault) {
                      <span class="absolute top-3 right-3 text-xs bg-primary/10 text-primary font-semibold px-2 py-0.5 rounded-full">Default</span>
                    }
                    <p class="font-semibold text-gray-900">{{addr.fullName}}</p>
                    <p class="text-sm text-gray-500 mt-1">{{addr.street}}</p>
                    <p class="text-sm text-gray-500">{{addr.city}}, {{addr.state}} {{addr.zipCode}}</p>
                    <p class="text-sm text-gray-500">{{addr.country}}</p>
                    <p class="text-sm text-gray-500 mt-1">{{addr.phone}}</p>
                    <div class="flex gap-2 mt-3">
                      <button class="btn-ghost text-xs">Edit</button>
                      <button class="text-xs text-error hover:text-error/80">Remove</button>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        }
      </div>
    </div>

    <!-- Edit Profile Modal -->
    @if (editModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" (click)="editModal.set(false)">
        <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-6" (click)="$event.stopPropagation()">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-bold text-gray-900">Edit Profile</h3>
            <button (click)="editModal.set(false)" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-all">
              <span class="material-icons text-gray-400">close</span>
            </button>
          </div>
          <form #editForm="ngForm" (ngSubmit)="saveProfile()" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input [(ngModel)]="editModel.firstName" name="firstName" required class="input-field" placeholder="First name">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input [(ngModel)]="editModel.lastName" name="lastName" required class="input-field" placeholder="Last name">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input [(ngModel)]="editModel.phone" name="phone" class="input-field" placeholder="Phone number">
            </div>
            <div class="flex gap-3 pt-2">
              <button type="button" (click)="editModal.set(false)" class="btn-ghost flex-1">Cancel</button>
              <button type="submit" [disabled]="editForm.invalid || saving()" class="btn-primary flex-1">
                @if (saving()) {
                  <svg class="animate-spin h-4 w-4 mx-auto" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                } @else {
                  Save Changes
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    }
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
export default class AccountComponent implements OnInit {
  private auth = inject(AuthService);
  private orderService = inject(OrderService);
  private wishlistService = inject(WishlistService);
  private productService = inject(ProductService);

  user = this.auth.user;
  activeTab = signal<string>('profile');
  orders = signal<Order[]>([]);
  wishlistProducts = signal<Product[]>([]);
  expandedOrder = signal<string | null>(null);
  uploading = signal(false);
  editModal = signal(false);
  editModel = { firstName: '', lastName: '', phone: '' };
  saving = signal(false);

  tabs = [
    { id: 'profile', label: 'Profile', icon: 'person' },
    { id: 'orders', label: 'Orders', icon: 'receipt_long' },
    { id: 'wishlist', label: 'Wishlist', icon: 'favorite' },
    { id: 'addresses', label: 'Addresses', icon: 'location_on' },
  ];

  get profileDetails() {
    const u = this.user();
    return [
      { label: 'First Name', value: u?.firstName },
      { label: 'Last Name', value: u?.lastName },
      { label: 'Email', value: u?.email },
      { label: 'Phone', value: u?.phone },
      { label: 'Member Since', value: u?.createdAt ? new Date(u.createdAt).toLocaleDateString() : '' },
      { label: 'Saved Addresses', value: String(u?.addresses?.length ?? 0) },
    ];
  }

  get addresses() {
    return signal(this.user()?.addresses ?? []);
  }

  getInitials(): string {
    const u = this.user();
    if (!u) return '?';
    return (u.firstName?.[0] ?? '') + (u.lastName?.[0] ?? '');
  }

  ngOnInit(): void {
    this.orderService.getOrders().subscribe(orders => this.orders.set(orders));
    this.wishlistService.getWishlistProducts().subscribe(products => this.wishlistProducts.set(products));
  }

  toggleOrder(id: string): void {
    this.expandedOrder.set(this.expandedOrder() === id ? null : id);
  }

  removeFromWishlist(productId: string): void {
    this.wishlistService.remove(productId);
    this.wishlistService.getWishlistProducts().subscribe(products => this.wishlistProducts.set(products));
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.uploading.set(true);
    this.auth.uploadAvatar(file).finally(() => this.uploading.set(false));
    input.value = '';
  }

  openEditModal(): void {
    const u = this.user();
    this.editModel = {
      firstName: u?.firstName ?? '',
      lastName: u?.lastName ?? '',
      phone: u?.phone ?? '',
    };
    this.editModal.set(true);
  }

  saveProfile(): void {
    this.saving.set(true);
    this.auth.updateProfile(this.editModel).subscribe({
      complete: () => {
        this.saving.set(false);
        this.editModal.set(false);
      },
    });
  }
}
