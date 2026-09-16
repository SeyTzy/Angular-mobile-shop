import { Component, inject, signal, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';
import { LanguageService } from '../../services/language.service';
import { Order, Product, Address } from '../../models/product.model';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, NgClass, FormsModule],
  template: `
    <div class="min-h-screen bg-[#fafbfe] py-8 sm:py-12">
      <div class="page-container space-y-8">
        
        <!-- PROFILE HERO HEADER -->
        <div class="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-10 shadow-2xl border border-slate-800/80">
          <!-- Background Ambient Glow Mesh -->
          <div class="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none"></div>
          <div class="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-indigo-600/15 blur-3xl pointer-events-none"></div>
          
          <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            
            <!-- User Identity Group -->
            <div class="flex flex-col sm:flex-row items-center sm:items-start md:items-center gap-5 sm:gap-6 text-center sm:text-left w-full md:w-auto">
              <!-- Avatar with upload trigger -->
              <div class="relative group flex-shrink-0">
                <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden ring-4 ring-white/15 shadow-2xl bg-slate-900 flex items-center justify-center">
                  @if (user()?.avatar) {
                    <img [src]="user()?.avatar" [alt]="user()?.firstName" class="w-full h-full object-cover">
                  } @else {
                    <div class="w-full h-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-3xl font-black">
                      {{getInitials()}}
                    </div>
                  }
                </div>

                <!-- Camera / Change Photo Button -->
                <button (click)="fileInput.click()"
                        [disabled]="uploading()"
                        class="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-blue-600 text-white shadow-lg border-2 border-slate-900 flex items-center justify-center hover:bg-blue-500 hover:scale-110 active:scale-95 transition-all cursor-pointer"
                        title="Change profile photo">
                  @if (uploading()) {
                    <svg class="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                    </svg>
                  } @else {
                    <span class="material-icons text-base">photo_camera</span>
                  }
                </button>
                <input #fileInput type="file" accept="image/*" hidden (change)="onFileSelected($event)">
              </div>

              <!-- Name & Meta Info -->
              <div class="space-y-2">
                <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {{user()?.firstName || 'Guest'}} {{user()?.lastName || 'User'}}
                  </h1>
                  
                  <!-- Google OAuth Verified Badge -->
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white shadow-xs">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span>{{ lang.t('account.badge_google') }}</span>
                  </span>

                  <!-- Role Pill -->
                  <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold capitalize"
                        [ngClass]="user()?.role === 'admin' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'">
                    <span class="w-1.5 h-1.5 rounded-full" [ngClass]="user()?.role === 'admin' ? 'bg-purple-400' : 'bg-emerald-400'"></span>
                    {{user()?.role === 'admin' ? lang.t('account.badge_admin') : lang.t('account.badge_shopper')}}
                  </span>
                </div>

                <div class="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-300">
                  <span class="flex items-center gap-1">
                    <span class="material-icons text-sm text-blue-400">mail</span>
                    <span>{{user()?.email}}</span>
                  </span>
                  <span class="text-slate-600">•</span>
                  <span class="flex items-center gap-1">
                    <span class="material-icons text-sm text-slate-400">calendar_today</span>
                    <span>{{ lang.t('account.joined') }}: {{user()?.createdAt | date:'MMMM yyyy'}}</span>
                  </span>
                </div>
              </div>
            </div>

            <!-- Header Quick Actions -->
            <div class="flex items-center gap-3 w-full md:w-auto justify-center md:justify-end pt-4 md:pt-0 border-t md:border-t-0 border-slate-800">
              <button (click)="openEditModal()"
                      class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/15 backdrop-blur-md transition-all flex items-center gap-1.5 active:scale-95">
                <span class="material-icons text-sm">edit</span>
                <span>{{ lang.t('account.edit_profile') }}</span>
              </button>
              <button (click)="logout()"
                      class="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-semibold text-xs border border-rose-500/20 transition-all flex items-center gap-1.5 active:scale-95">
                <span class="material-icons text-sm">logout</span>
                <span>{{ lang.t('nav.sign_out') }}</span>
              </button>
            </div>

          </div>
        </div>

        <!-- QUICK METRICS STRIP -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <div (click)="activeTab.set('orders')"
               class="card p-5 cursor-pointer hover:border-primary/40 transition-all flex items-center gap-4">
            <div class="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm">
              <span class="material-icons text-2xl">receipt_long</span>
            </div>
            <div>
              <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">{{ lang.t('account.stat_orders') }}</p>
              <p class="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">{{orders().length}}</p>
            </div>
          </div>

          <div (click)="activeTab.set('wishlist')"
               class="card p-5 cursor-pointer hover:border-primary/40 transition-all flex items-center gap-4">
            <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center flex-shrink-0 shadow-sm">
              <span class="material-icons text-2xl">favorite</span>
            </div>
            <div>
              <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">{{ lang.t('account.stat_wishlist') }}</p>
              <p class="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">{{wishlistProducts().length}}</p>
            </div>
          </div>

          <div (click)="activeTab.set('addresses')"
               class="card p-5 cursor-pointer hover:border-primary/40 transition-all flex items-center gap-4">
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 shadow-sm">
              <span class="material-icons text-2xl">location_on</span>
            </div>
            <div>
              <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">{{ lang.t('account.stat_addresses') }}</p>
              <p class="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">{{addresses.length}}</p>
            </div>
          </div>

          <div (click)="activeTab.set('security')"
               class="card p-5 cursor-pointer hover:border-primary/40 transition-all flex items-center gap-4">
            <div class="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 shadow-sm">
              <span class="material-icons text-2xl">security</span>
            </div>
            <div>
              <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">{{ lang.t('account.stat_security') }}</p>
              <p class="text-xs sm:text-sm font-black text-emerald-600 mt-1 flex items-center gap-1">
                <span class="material-icons text-sm">verified</span>
                <span>Google OAuth 2.0</span>
              </p>
            </div>
          </div>

        </div>

        <!-- NAVIGATION TABS -->
        <div class="flex gap-1.5 p-1.5 bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-x-auto">
          @for (tab of tabs; track tab.id) {
            <button (click)="activeTab.set(tab.id)"
                    class="flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-all duration-200"
                    [ngClass]="activeTab() === tab.id 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/60'">
              <span class="material-icons text-lg">{{tab.icon}}</span>
              <span>{{tab.label}}</span>
            </button>
          }
        </div>

        <!-- TAB 1: PROFILE OVERVIEW & GOOGLE CONNECTED IDENTITY -->
        @if (activeTab() === 'profile') {
          <div class="grid lg:grid-cols-3 gap-6">
            
            <!-- Left Card: Google Identity Showcase -->
            <div class="lg:col-span-1 space-y-6">
              <div class="card p-6 bg-gradient-to-b from-white to-slate-50 border-gray-200/80">
                <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-4">
                  <span class="material-icons text-base">verified_user</span>
                  <span>Connected Identity</span>
                </div>

                <div class="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 mb-5">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs">
                      <svg class="w-6 h-6" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-gray-900">Google Account</h4>
                      <p class="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                        <span class="material-icons text-xs">check_circle</span>
                        Authenticated
                      </p>
                    </div>
                  </div>
                </div>

                <div class="space-y-3 text-xs">
                  <div class="flex justify-between py-2 border-b border-gray-100">
                    <span class="text-gray-500">Google Email</span>
                    <span class="font-bold text-gray-900 truncate max-w-[170px]">{{user()?.email}}</span>
                  </div>
                  <div class="flex justify-between py-2 border-b border-gray-100">
                    <span class="text-gray-500">Avatar Sync</span>
                    <span class="font-bold text-emerald-600">Active</span>
                  </div>
                  <div class="flex justify-between py-2 border-b border-gray-100">
                    <span class="text-gray-500">User ID</span>
                    <span class="font-mono text-[10px] text-gray-400 truncate max-w-[150px]">{{user()?.id}}</span>
                  </div>
                  <div class="flex justify-between py-2">
                    <span class="text-gray-500">Auth Token</span>
                    <span class="font-bold text-gray-700">OAuth 2.0 SSL</span>
                  </div>
                </div>

                <button (click)="fileInput.click()" class="btn-outline text-xs w-full mt-4">
                  <span class="material-icons text-sm">cloud_upload</span>
                  <span>Upload Custom Photo</span>
                </button>
              </div>

              <!-- Quick Banner -->
              <div class="card p-6 bg-gradient-to-br from-indigo-900 to-slate-900 text-white shadow-xl">
                <span class="px-2.5 py-1 rounded-md bg-white/10 text-[10px] font-extrabold uppercase tracking-wider text-indigo-300">VIP Member Perks</span>
                <h4 class="text-base font-bold mt-2.5 mb-1 text-white">Free Express Shipping</h4>
                <p class="text-xs text-slate-300 mb-4 leading-relaxed">Enjoy complimentary express delivery and priority warranty servicing on all smartphone orders.</p>
                <a routerLink="/shop" class="inline-flex items-center gap-1 text-xs font-bold text-blue-400 hover:text-blue-300">
                  <span>Browse Flagships</span>
                  <span class="material-icons text-sm">arrow_forward</span>
                </a>
              </div>
            </div>

            <!-- Right Area: Personal Details Grid -->
            <div class="lg:col-span-2 space-y-6">
              <div class="card p-6 sm:p-8">
                <div class="flex items-center justify-between mb-6">
                  <div>
                    <h3 class="text-lg font-bold text-gray-900">{{ lang.t('account.personal_info') }}</h3>
                    <p class="text-xs text-gray-500 mt-0.5">Your profile details synced from Google and editable anytime</p>
                  </div>
                  <button (click)="openEditModal()" class="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5">
                    <span class="material-icons text-sm">edit</span>
                    <span>{{ lang.t('account.edit_profile') }}</span>
                  </button>
                </div>

                <div class="grid sm:grid-cols-2 gap-4">
                  <div class="p-4 rounded-2xl bg-slate-50 border border-gray-100">
                    <p class="text-[11px] text-gray-400 uppercase font-bold tracking-wider">{{ lang.t('account.modal_first_name') }}</p>
                    <p class="text-sm font-bold text-gray-900 mt-1">{{user()?.firstName || 'Not specified'}}</p>
                  </div>

                  <div class="p-4 rounded-2xl bg-slate-50 border border-gray-100">
                    <p class="text-[11px] text-gray-400 uppercase font-bold tracking-wider">{{ lang.t('account.modal_last_name') }}</p>
                    <p class="text-sm font-bold text-gray-900 mt-1">{{user()?.lastName || 'Not specified'}}</p>
                  </div>

                  <div class="p-4 rounded-2xl bg-slate-50 border border-gray-100">
                    <p class="text-[11px] text-gray-400 uppercase font-bold tracking-wider">{{ lang.t('account.email') }}</p>
                    <div class="flex items-center justify-between mt-1">
                      <p class="text-sm font-bold text-gray-900 truncate">{{user()?.email}}</p>
                      <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 border border-emerald-200">Verified</span>
                    </div>
                  </div>

                  <div class="p-4 rounded-2xl bg-slate-50 border border-gray-100">
                    <p class="text-[11px] text-gray-400 uppercase font-bold tracking-wider">{{ lang.t('account.phone') }}</p>
                    <p class="text-sm font-bold text-gray-900 mt-1">{{user()?.phone || 'No phone added yet'}}</p>
                  </div>

                  <!-- Language Setting Card in Profile -->
                  <div class="p-4 rounded-2xl bg-slate-50 border border-gray-100 flex items-center justify-between sm:col-span-2">
                    <div>
                      <p class="text-[11px] text-gray-400 uppercase font-bold tracking-wider">{{ lang.t('account.display_lang') }}</p>
                      <p class="text-sm font-bold text-gray-900 mt-1 flex items-center gap-2">
                        <span class="text-base">{{ lang.currentLang() === 'kh' ? '🇰🇭' : '🇺🇸' }}</span>
                        <span>{{ lang.currentLang() === 'kh' ? 'ភាសាខ្មែរ (Khmer)' : 'English (United States)' }}</span>
                      </p>
                    </div>
                    <div class="flex items-center p-1 bg-white rounded-xl border border-gray-200 shadow-xs text-xs font-bold">
                      <button (click)="lang.setLanguage('en')"
                              [ngClass]="lang.currentLang() === 'en' ? 'bg-primary text-white shadow-xs font-black' : 'text-gray-600 hover:text-gray-950'"
                              class="px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5">
                        <span>🇺🇸</span>
                        <span>EN</span>
                      </button>
                      <button (click)="lang.setLanguage('kh')"
                              [ngClass]="lang.currentLang() === 'kh' ? 'bg-primary text-white shadow-xs font-black' : 'text-gray-600 hover:text-gray-950'"
                              class="px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5">
                        <span>🇰🇭</span>
                        <span>KH</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div class="mt-6 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <div class="flex items-center gap-2 text-xs text-gray-500">
                    <span class="material-icons text-emerald-500 text-sm">lock</span>
                    <span>All personal data is encrypted with SHA-256 standard.</span>
                  </div>
                  <a routerLink="/orders" class="text-xs font-bold text-primary hover:underline">
                    View Complete Order History &rarr;
                  </a>
                </div>
              </div>

              <!-- Quick Recent Orders Preview -->
              <div class="card p-6 sm:p-8">
                <div class="flex items-center justify-between mb-4">
                  <h3 class="text-base font-bold text-gray-900">Recent Activity</h3>
                  <button (click)="activeTab.set('orders')" class="text-xs font-bold text-primary hover:underline">
                    See All ({{orders().length}})
                  </button>
                </div>

                @if (orders().length === 0) {
                  <div class="text-center py-8 text-gray-400 text-sm">
                    <span class="material-icons text-3xl mb-1 text-gray-300">shopping_bag</span>
                    <p>No recent orders placed yet.</p>
                  </div>
                } @else {
                  <div class="space-y-3">
                    @for (order of orders().slice(0, 2); track order.id) {
                      <div class="p-3.5 rounded-xl border border-gray-100 bg-slate-50/50 flex items-center justify-between text-xs">
                        <div class="flex items-center gap-3">
                          <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                            <span class="material-icons text-sm">receipt</span>
                          </div>
                          <div>
                            <p class="font-bold text-gray-900">{{order.id}}</p>
                            <p class="text-gray-400">{{order.items.length}} item(s) • {{order.createdAt | date:'shortDate'}}</p>
                          </div>
                        </div>
                        <div class="flex items-center gap-3">
                          <span class="font-black text-gray-900">{{order.total | currency}}</span>
                          <span class="status-badge" [ngClass]="'status-' + order.status">{{order.status}}</span>
                        </div>
                      </div>
                    }
                  </div>
                }
              </div>
            </div>

          </div>
        }

        <!-- TAB 2: ORDER HISTORY -->
        @if (activeTab() === 'orders') {
          <div class="card p-6 sm:p-8">
            <div class="flex items-center justify-between mb-6">
              <div>
                <h3 class="text-lg font-bold text-gray-900">Order History</h3>
                <p class="text-xs text-gray-500 mt-0.5">Track your past purchases, shipment statuses, and receipts</p>
              </div>
              <a routerLink="/shop" class="btn-primary text-xs py-2 px-4">
                <span class="material-icons text-sm">storefront</span>
                <span>Continue Shopping</span>
              </a>
            </div>

            @if (orders().length === 0) {
              <div class="text-center py-16">
                <div class="w-16 h-16 mx-auto rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                  <span class="material-icons text-3xl">receipt_long</span>
                </div>
                <h4 class="text-base font-bold text-gray-900">No orders placed yet</h4>
                <p class="text-xs text-gray-500 mt-1 max-w-sm mx-auto">Explore our new smartphones and enjoy express shipping on your very first order.</p>
                <a routerLink="/shop" class="btn-primary mt-5 text-xs">Explore All Devices</a>
              </div>
            } @else {
              <div class="space-y-4">
                @for (order of orders(); track order.id) {
                  <div class="p-5 rounded-2xl border border-gray-100 hover:border-gray-300 transition-all bg-white shadow-xs">
                    
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
                         (click)="toggleOrder(order.id)">
                      <div class="flex items-center gap-4">
                        <div class="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">
                          <span class="material-icons text-xl">inventory_2</span>
                        </div>
                        <div>
                          <div class="flex items-center gap-2">
                            <span class="text-sm font-black text-gray-900">{{order.id}}</span>
                            <span class="status-badge" [ngClass]="'status-' + order.status">{{order.status}}</span>
                          </div>
                          <p class="text-xs text-gray-400 mt-0.5">Placed on {{order.createdAt | date:'mediumDate'}} • {{order.items.length}} item(s)</p>
                        </div>
                      </div>

                      <div class="flex items-center gap-5 self-end sm:self-center">
                        <div class="text-right">
                          <span class="text-xs text-gray-400 block font-medium">Total Amount</span>
                          <span class="text-base font-black text-gray-900">{{order.total | currency}}</span>
                        </div>
                        <button class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 transition-transform"
                                [ngClass]="{'rotate-180': expandedOrder() === order.id}">
                          <span class="material-icons text-sm">expand_more</span>
                        </button>
                      </div>
                    </div>

                    <!-- Accordion Details -->
                    @if (expandedOrder() === order.id) {
                      <div class="mt-5 pt-5 border-t border-gray-100 animate-fadeIn">
                        <div class="space-y-3 mb-5">
                          @for (item of order.items; track item.productId) {
                            <div class="flex items-center gap-3.5 p-2 rounded-xl bg-slate-50">
                              <img [src]="item.image" [alt]="item.name" class="w-12 h-12 rounded-lg object-contain bg-white p-1 border border-gray-100">
                              <div class="flex-1 min-w-0">
                                <p class="text-xs font-bold text-gray-900 truncate">{{item.name}}</p>
                                <p class="text-[11px] text-gray-400">Qty: {{item.quantity}} × {{item.price | currency}}</p>
                              </div>
                              <span class="text-xs font-black text-gray-900">{{item.price * item.quantity | currency}}</span>
                            </div>
                          }
                        </div>

                        <div class="grid sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 text-xs">
                          <div>
                            <span class="text-gray-400 block font-semibold uppercase text-[10px]">Shipping Destination</span>
                            <p class="font-bold text-gray-800 mt-0.5">{{order.shippingAddress.fullName}}</p>
                            <p class="text-gray-600">{{order.shippingAddress.street}}, {{order.shippingAddress.city}}</p>
                          </div>
                          <div>
                            <span class="text-gray-400 block font-semibold uppercase text-[10px]">Payment Information</span>
                            <p class="font-bold text-gray-800 mt-0.5 capitalize">{{order.paymentMethod}}</p>
                            <p class="text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                              <span class="material-icons text-xs">verified</span>
                              Payment Confirmed
                            </p>
                          </div>
                        </div>
                      </div>
                    }

                  </div>
                }
              </div>
            }
          </div>
        }

        <!-- TAB 3: WISHLIST -->
        @if (activeTab() === 'wishlist') {
          <div class="card p-6 sm:p-8">
            <div class="flex items-center justify-between mb-6">
              <div>
                <h3 class="text-lg font-bold text-gray-900">Saved Wishlist</h3>
                <p class="text-xs text-gray-500 mt-0.5">Flagships and gadgets you have bookmarked for later</p>
              </div>
              <span class="text-xs font-bold text-primary">{{wishlistProducts().length}} Devices</span>
            </div>

            @if (wishlistProducts().length === 0) {
              <div class="text-center py-16">
                <div class="w-16 h-16 mx-auto rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-3">
                  <span class="material-icons text-3xl">favorite_border</span>
                </div>
                <h4 class="text-base font-bold text-gray-900">Your wishlist is empty</h4>
                <p class="text-xs text-gray-500 mt-1 max-w-sm mx-auto">Explore all flagships and tap the heart icon on any device to save it here.</p>
                <a routerLink="/shop" class="btn-primary mt-5 text-xs">Browse Products</a>
              </div>
            } @else {
              <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                @for (product of wishlistProducts(); track product.id) {
                  <div class="card overflow-hidden flex flex-col justify-between border-gray-100 hover:border-gray-300">
                    <div class="relative aspect-square p-4 bg-gradient-to-b from-slate-50 to-gray-100/60 flex items-center justify-center">
                      <a [routerLink]="['/product', product.slug]" class="w-full h-full flex items-center justify-center">
                        <img [src]="product.thumbnail" [alt]="product.name" class="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300">
                      </a>
                      <button (click)="removeFromWishlist(product.id)"
                              class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white shadow-md text-rose-500 flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
                              title="Remove from wishlist">
                        <span class="material-icons text-base">close</span>
                      </button>
                    </div>

                    <div class="p-4 flex flex-col flex-1 justify-between gap-3">
                      <div>
                        <span class="text-[10px] font-bold uppercase text-primary">{{product.brand}}</span>
                        <a [routerLink]="['/product', product.slug]" class="block mt-1">
                          <h4 class="text-xs sm:text-sm font-bold text-gray-900 line-clamp-2 hover:text-primary transition-colors">
                            {{product.name}}
                          </h4>
                        </a>
                      </div>

                      <div class="pt-2 border-t border-gray-100 flex items-center justify-between">
                        <div>
                          <span class="text-sm sm:text-base font-black text-gray-900">
                            {{(product.salePrice || product.price) | currency}}
                          </span>
                        </div>
                        <button (click)="quickAddToCart(product)"
                                class="px-3 py-1.5 rounded-lg bg-gray-950 hover:bg-primary text-white text-xs font-bold transition-all active:scale-95 flex items-center gap-1">
                          <span class="material-icons text-xs">shopping_bag</span>
                          <span class="hidden sm:inline">Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        }

        <!-- TAB 4: SAVED ADDRESSES -->
        @if (activeTab() === 'addresses') {
          <div class="card p-6 sm:p-8">
            <div class="flex items-center justify-between mb-6">
              <div>
                <h3 class="text-lg font-bold text-gray-900">Saved Addresses</h3>
                <p class="text-xs text-gray-500 mt-0.5">Manage delivery addresses for quick one-click checkouts</p>
              </div>
              <button (click)="openAddressModal()" class="btn-primary text-xs py-2 px-4 flex items-center gap-1.5">
                <span class="material-icons text-sm">add_location</span>
                <span>Add Address</span>
              </button>
            </div>

            @if (addresses.length === 0) {
              <div class="text-center py-16">
                <div class="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                  <span class="material-icons text-3xl">location_off</span>
                </div>
                <h4 class="text-base font-bold text-gray-900">No addresses saved yet</h4>
                <p class="text-xs text-gray-500 mt-1 max-w-sm mx-auto">Add your shipping destination now so checkout is lightning fast next time.</p>
                <button (click)="openAddressModal()" class="btn-primary mt-5 text-xs">Add Shipping Address</button>
              </div>
            } @else {
              <div class="grid sm:grid-cols-2 gap-4 sm:gap-6">
                @for (addr of addresses; track addr.id) {
                  <div class="p-5 rounded-2xl border border-gray-200/80 bg-white relative flex flex-col justify-between">
                    <div>
                      <div class="flex items-center justify-between mb-2">
                        <span class="font-bold text-sm text-gray-900">{{addr.fullName}}</span>
                        @if (addr.isDefault) {
                          <span class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                            Default
                          </span>
                        }
                      </div>
                      <p class="text-xs text-gray-600">{{addr.street}}</p>
                      <p class="text-xs text-gray-600">{{addr.city}}, {{addr.state}} {{addr.zipCode}}</p>
                      <p class="text-xs text-gray-600 font-medium">{{addr.country}}</p>
                      <p class="text-xs text-gray-400 mt-2">Phone: {{addr.phone}}</p>
                    </div>

                    <div class="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                      @if (!addr.isDefault) {
                        <button (click)="setDefaultAddress(addr.id)" class="text-primary font-bold hover:underline">Set as Default</button>
                      } @else {
                        <span class="text-emerald-600 font-bold flex items-center gap-1">
                          <span class="material-icons text-xs">check</span>
                          Primary Address
                        </span>
                      }
                      <button (click)="removeAddress(addr.id)" class="text-rose-500 font-bold hover:underline">Remove</button>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        }

        <!-- TAB 5: SECURITY & CONNECTED ACCOUNTS -->
        @if (activeTab() === 'security') {
          <div class="card p-6 sm:p-8 space-y-6">
            <div>
              <h3 class="text-lg font-bold text-gray-900">Security & Account Provider</h3>
              <p class="text-xs text-gray-500 mt-0.5">Manage your OAuth session, connected Google credentials, and authentication security</p>
            </div>

            <!-- Provider Showcase Card -->
            <div class="p-6 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-white flex items-center justify-center p-2 shadow-md">
                  <svg class="w-full h-full" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>
                <div>
                  <h4 class="text-sm font-black text-white">Google OAuth 2.0</h4>
                  <p class="text-xs text-slate-400">Linked to {{user()?.email}}</p>
                </div>
              </div>
              <span class="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1">
                <span class="material-icons text-xs">check_circle</span>
                Protected by Google
              </span>
            </div>

            <div class="grid sm:grid-cols-2 gap-4 text-xs">
              <div class="p-4 rounded-xl border border-gray-100 bg-slate-50">
                <span class="text-gray-400 font-bold uppercase text-[10px]">Session Status</span>
                <p class="text-sm font-bold text-gray-900 mt-1">Active (Authenticated)</p>
                <p class="text-gray-500 mt-0.5">Auto-refreshed via Firebase Client</p>
              </div>

              <div class="p-4 rounded-xl border border-gray-100 bg-slate-50">
                <span class="text-gray-400 font-bold uppercase text-[10px]">Security Protocol</span>
                <p class="text-sm font-bold text-gray-900 mt-1">256-bit End-to-End SSL</p>
                <p class="text-gray-500 mt-0.5">Strict HTTPS verification</p>
              </div>
            </div>

            <div class="pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                <h4 class="text-sm font-bold text-gray-900">Sign Out of this Device</h4>
                <p class="text-xs text-gray-500">You will need to sign in with Google again to access your account</p>
              </div>
              <button (click)="logout()" class="btn-secondary text-xs text-rose-600 hover:bg-rose-50 border border-rose-200 py-2.5 px-4">
                Sign Out
              </button>
            </div>
          </div>
        }

      </div>
    </div>

    <!-- EDIT PROFILE MODAL -->
    @if (editModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn"
           (click)="editModal.set(false)">
        <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 sm:p-8 border border-gray-100 max-h-[90vh] overflow-y-auto"
             (click)="$event.stopPropagation()">
          
          <!-- Header -->
          <div class="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <span class="material-icons text-xl">manage_accounts</span>
              </div>
              <div>
                <h3 class="text-lg font-black text-gray-900">{{ lang.t('account.modal_edit_title') }}</h3>
                <p class="text-xs text-gray-500">Update your personal profile and photo</p>
              </div>
            </div>
            <button (click)="editModal.set(false)" class="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-all text-gray-400 hover:text-gray-900">
              <span class="material-icons text-base">close</span>
            </button>
          </div>

          <!-- AVATAR / PHOTO SECTION -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-gray-100 mb-6 space-y-4">
            <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider">Profile Photo</label>
            
            <div class="flex flex-col sm:flex-row items-center gap-5">
              <!-- Avatar Preview -->
              <div class="relative group flex-shrink-0">
                <div class="w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-white shadow-md bg-slate-900 flex items-center justify-center">
                  @if (avatarPreview()) {
                    <img [src]="avatarPreview()" alt="Preview" class="w-full h-full object-cover">
                  } @else {
                    <div class="w-full h-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-black">
                      {{getInitials()}}
                    </div>
                  }
                </div>
              </div>

              <!-- Avatar Action Buttons -->
              <div class="space-y-2 flex-1 text-center sm:text-left">
                <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <button type="button" (click)="modalFileInput.click()" class="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5">
                    <span class="material-icons text-sm">photo_camera</span>
                    <span>{{ lang.t('account.change_photo') }}</span>
                  </button>
                  <input #modalFileInput type="file" accept="image/*" hidden (change)="onModalFileSelected($event)">

                  @if (avatarPreview()) {
                    <button type="button" (click)="removeAvatar()" class="text-xs text-rose-500 hover:text-rose-700 hover:bg-rose-50 py-2 px-2.5 rounded-xl border border-rose-200 transition-all flex items-center gap-1">
                      <span class="material-icons text-sm">delete_outline</span>
                      <span>{{ lang.t('account.remove_photo') }}</span>
                    </button>
                  }

                  <button type="button" (click)="showUrlInput.set(!showUrlInput())" class="text-xs text-gray-600 hover:text-gray-900 py-2 px-2.5 rounded-xl border border-gray-200 hover:bg-gray-100 transition-all flex items-center gap-1">
                    <span class="material-icons text-sm">link</span>
                    <span>URL</span>
                  </button>
                </div>

                <p class="text-[11px] text-gray-400">Supported: JPG, PNG, WebP or direct image links</p>
              </div>
            </div>

            <!-- Optional Image URL Input -->
            @if (showUrlInput()) {
              <div class="pt-2">
                <div class="flex gap-2">
                  <input [(ngModel)]="customAvatarUrl" placeholder="https://example.com/photo.jpg" class="input-field text-xs py-2 flex-1">
                  <button type="button" (click)="applyCustomUrl()" class="btn-primary text-xs py-2 px-4 whitespace-nowrap">Apply</button>
                </div>
              </div>
            }

            <!-- Avatar Presets -->
            <div class="pt-2 border-t border-gray-200/60">
              <p class="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2.5">{{ lang.t('account.choose_avatar') }}</p>
              <div class="flex items-center gap-2.5 overflow-x-auto pb-1">
                @for (preset of presetAvatars; track preset) {
                  <button type="button"
                          (click)="selectPresetAvatar(preset)"
                          class="w-10 h-10 rounded-xl overflow-hidden ring-2 transition-all flex-shrink-0 hover:scale-110 active:scale-95"
                          [ngClass]="avatarPreview() === preset ? 'ring-primary shadow-md scale-105' : 'ring-transparent opacity-80 hover:opacity-100'">
                    <img [src]="preset" alt="Avatar preset" class="w-full h-full object-cover">
                  </button>
                }
              </div>
            </div>
          </div>

          <!-- FORM INPUTS -->
          <form #editForm="ngForm" (ngSubmit)="saveProfile()" class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  {{ lang.t('account.modal_first_name') }} <span class="text-rose-500">*</span>
                </label>
                <div class="relative">
                  <span class="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">badge</span>
                  <input [(ngModel)]="editModel.firstName" name="firstName" required class="input-field pl-9" placeholder="Enter first name">
                </div>
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  {{ lang.t('account.modal_last_name') }} <span class="text-rose-500">*</span>
                </label>
                <div class="relative">
                  <span class="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">badge</span>
                  <input [(ngModel)]="editModel.lastName" name="lastName" required class="input-field pl-9" placeholder="Enter last name">
                </div>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                {{ lang.t('account.email') }}
              </label>
              <div class="relative">
                <span class="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">mail</span>
                <input [(ngModel)]="editModel.email" name="email" type="email" class="input-field pl-9" placeholder="your.email@example.com">
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                {{ lang.t('account.modal_phone') }}
              </label>
              <div class="relative">
                <span class="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">phone</span>
                <input [(ngModel)]="editModel.phone" name="phone" class="input-field pl-9" placeholder="+855 99 649 877">
              </div>
            </div>

            <div class="flex gap-3 pt-4 border-t border-gray-100">
              <button type="button" (click)="editModal.set(false)" class="btn-ghost flex-1 text-xs py-3">
                {{ lang.t('account.modal_cancel') }}
              </button>
              <button type="submit" [disabled]="editForm.invalid || saving()" class="btn-primary flex-1 text-xs py-3">
                @if (saving()) {
                  <svg class="animate-spin h-4 w-4 mx-auto" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                } @else {
                  <span>{{ lang.t('account.modal_save') }}</span>
                }
              </button>
            </div>
          </form>

        </div>
      </div>
    }

    <!-- ADD ADDRESS MODAL -->
    @if (addressModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn"
           (click)="addressModal.set(false)">
        <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 sm:p-8 border border-gray-100"
             (click)="$event.stopPropagation()">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-black text-gray-900">Add Shipping Address</h3>
            <button (click)="addressModal.set(false)" class="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-all text-gray-400 hover:text-gray-900">
              <span class="material-icons text-base">close</span>
            </button>
          </div>

          <form #addrForm="ngForm" (ngSubmit)="saveAddress()" class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Recipient Full Name</label>
              <input [(ngModel)]="newAddress.fullName" name="fullName" required class="input-field" placeholder="Full name">
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Street Address</label>
              <input [(ngModel)]="newAddress.street" name="street" required class="input-field" placeholder="Street name and house/apartment #">
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">City</label>
                <input [(ngModel)]="newAddress.city" name="city" required class="input-field" placeholder="City">
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">State / Province</label>
                <input [(ngModel)]="newAddress.state" name="state" required class="input-field" placeholder="State">
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Postal Code</label>
                <input [(ngModel)]="newAddress.zipCode" name="zipCode" required class="input-field" placeholder="ZIP">
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Country</label>
                <input [(ngModel)]="newAddress.country" name="country" required class="input-field" placeholder="Country">
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Contact Phone</label>
              <input [(ngModel)]="newAddress.phone" name="phone" required class="input-field" placeholder="Phone number">
            </div>
            <label class="flex items-center gap-2 cursor-pointer pt-2">
              <input type="checkbox" [(ngModel)]="newAddress.isDefault" name="isDefault" class="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary">
              <span class="text-xs text-gray-700 font-semibold">Set as primary default address</span>
            </label>

            <div class="flex gap-3 pt-4">
              <button type="button" (click)="addressModal.set(false)" class="btn-ghost flex-1 text-xs">Cancel</button>
              <button type="submit" [disabled]="addrForm.invalid" class="btn-primary flex-1 text-xs py-3">
                Save Address
              </button>
            </div>
          </form>
        </div>
      </div>
    }

    <!-- FLOATING TOAST NOTIFICATION -->
    @if (toastMessage()) {
      <div class="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl border transition-all duration-300 animate-fadeIn"
           [ngClass]="toastType() === 'success' 
             ? 'bg-slate-900/95 text-white border-emerald-500/30 shadow-emerald-950/20' 
             : 'bg-rose-950/95 text-white border-rose-500/30 shadow-rose-950/20'">
        <div class="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
             [ngClass]="toastType() === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'">
          <span class="material-icons text-lg">
            {{ toastType() === 'success' ? 'check_circle' : 'error' }}
          </span>
        </div>
        <div>
          <p class="text-xs font-bold">{{ toastType() === 'success' ? 'Success' : 'Error' }}</p>
          <p class="text-xs text-slate-300">{{ toastMessage() }}</p>
        </div>
        <button (click)="toastMessage.set(null)" class="ml-2 text-slate-400 hover:text-white transition-colors cursor-pointer">
          <span class="material-icons text-base">close</span>
        </button>
      </div>
    }
  `,
  styles: [`
    :host { display: contents; }
    .status-badge { @apply px-2.5 py-0.5 rounded-full text-[11px] font-extrabold capitalize; }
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
  private cartService = inject(CartService);
  private router = inject(Router);
  lang = inject(LanguageService);

  user = this.auth.user;
  activeTab = signal<string>('profile');
  orders = signal<Order[]>([]);
  wishlistProducts = signal<Product[]>([]);
  expandedOrder = signal<string | null>(null);
  uploading = signal(false);
  editModal = signal(false);
  addressModal = signal(false);
  saving = signal(false);

  editModel = {
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    avatar: '',
  };

  showUrlInput = signal(false);
  customAvatarUrl = '';
  selectedAvatarFile = signal<File | null>(null);
  avatarPreview = signal<string | null>(null);

  toastMessage = signal<string | null>(null);
  toastType = signal<'success' | 'error'>('success');
  private toastTimeout: any = null;

  readonly presetAvatars = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  ];

  newAddress: Address = {
    id: '',
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    isDefault: false,
    type: 'both'
  };

  get tabs() {
    return [
      { id: 'profile', label: this.lang.t('account.tab_overview'), icon: 'person' },
      { id: 'orders', label: this.lang.t('account.tab_orders'), icon: 'receipt_long' },
      { id: 'wishlist', label: this.lang.t('account.tab_wishlist'), icon: 'favorite' },
      { id: 'addresses', label: this.lang.t('account.tab_addresses'), icon: 'location_on' },
      { id: 'security', label: this.lang.t('account.tab_security'), icon: 'security' },
    ];
  }

  get addresses(): Address[] {
    const u = this.user();
    if (!u?.addresses || u.addresses.length === 0) {
      return [
        {
          id: 'addr_default',
          fullName: (u?.firstName ? `${u.firstName} ${u.lastName}` : 'Valued Customer'),
          phone: u?.phone || '+855 99 649 877',
          street: '123 Tech Boulevard, Innovation Suite #400',
          city: 'San Jose',
          state: 'California',
          zipCode: '95112',
          country: 'United States',
          isDefault: true,
          type: 'both'
        }
      ];
    }
    return u.addresses;
  }

  getInitials(): string {
    const u = this.user();
    if (!u) return '?';
    return (u.firstName?.[0] ?? 'P') + (u.lastName?.[0] ?? 'H');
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

  quickAddToCart(product: Product): void {
    this.cartService.addItem({
      productId: product.id,
      name: product.name,
      image: product.thumbnail,
      price: product.salePrice || product.price,
      quantity: 1,
      maxQuantity: product.stock
    });
  }

  showToast(message: string, type: 'success' | 'error' = 'success'): void {
    this.toastMessage.set(message);
    this.toastType.set(type);
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      this.toastMessage.set(null);
    }, 3500);
  }

  openEditModal(): void {
    const u = this.user();
    this.editModel = {
      firstName: u?.firstName ?? '',
      lastName: u?.lastName ?? '',
      phone: u?.phone ?? '',
      email: u?.email ?? '',
      avatar: u?.avatar ?? '',
    };
    this.avatarPreview.set(u?.avatar ?? null);
    this.selectedAvatarFile.set(null);
    this.customAvatarUrl = '';
    this.showUrlInput.set(false);
    this.editModal.set(true);
  }

  selectPresetAvatar(url: string): void {
    this.editModel.avatar = url;
    this.avatarPreview.set(url);
    this.selectedAvatarFile.set(null);
  }

  removeAvatar(): void {
    this.editModel.avatar = '';
    this.avatarPreview.set(null);
    this.selectedAvatarFile.set(null);
  }

  applyCustomUrl(): void {
    if (!this.customAvatarUrl.trim()) return;
    this.editModel.avatar = this.customAvatarUrl.trim();
    this.avatarPreview.set(this.customAvatarUrl.trim());
    this.selectedAvatarFile.set(null);
    this.showUrlInput.set(false);
  }

  onModalFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.selectedAvatarFile.set(file);

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      this.avatarPreview.set(result);
      this.editModel.avatar = result;
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  async saveProfile(): Promise<void> {
    this.saving.set(true);
    try {
      let finalAvatar = this.editModel.avatar;

      const fileToUpload = this.selectedAvatarFile();
      if (fileToUpload) {
        try {
          finalAvatar = await this.auth.uploadAvatar(fileToUpload);
        } catch (err) {
          console.warn('Avatar upload fallback used:', err);
        }
      }

      this.auth.updateProfile({
        firstName: this.editModel.firstName.trim(),
        lastName: this.editModel.lastName.trim(),
        phone: this.editModel.phone.trim(),
        email: this.editModel.email.trim(),
        avatar: finalAvatar,
      }).subscribe({
        next: () => {
          this.saving.set(false);
          this.editModal.set(false);
          this.showToast(this.lang.t('account.profile_updated', 'Profile updated successfully!'));
        },
        error: () => {
          this.saving.set(false);
          this.showToast('Failed to save profile. Please try again.', 'error');
        },
      });
    } catch {
      this.saving.set(false);
      this.showToast('Failed to save profile.', 'error');
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.uploading.set(true);
    this.auth.uploadAvatar(file)
      .then(() => {
        this.showToast(this.lang.t('account.avatar_updated', 'Profile photo updated!'));
      })
      .catch((err) => {
        console.error('Error uploading avatar:', err);
        this.showToast('Could not update avatar. Please try again.', 'error');
      })
      .finally(() => {
        this.uploading.set(false);
        input.value = '';
      });
  }

  openAddressModal(): void {
    this.newAddress = {
      id: 'addr_' + Date.now(),
      fullName: this.user()?.firstName ? `${this.user()?.firstName} ${this.user()?.lastName}` : '',
      phone: this.user()?.phone || '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States',
      isDefault: this.addresses.length === 0,
      type: 'both'
    };
    this.addressModal.set(true);
  }

  saveAddress(): void {
    const currentList = [...this.addresses];
    if (this.newAddress.isDefault) {
      currentList.forEach(a => a.isDefault = false);
    }
    currentList.push({ ...this.newAddress });
    this.auth.updateUser({ addresses: currentList }).subscribe();
    this.addressModal.set(false);
  }

  setDefaultAddress(id: string): void {
    const currentList = this.addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    }));
    this.auth.updateUser({ addresses: currentList }).subscribe();
  }

  removeAddress(id: string): void {
    const currentList = this.addresses.filter(a => a.id !== id);
    this.auth.updateUser({ addresses: currentList }).subscribe();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
}
