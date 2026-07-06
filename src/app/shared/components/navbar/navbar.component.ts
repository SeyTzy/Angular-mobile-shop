import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';

import { AuthService } from '../../../services/auth.service';
import { AppStore } from '../../../stores/app.store';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass],
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/70 backdrop-blur-xl shadow-sm">
      <nav class="page-container">
        <div class="flex items-center justify-between h-16 md:h-20">
          <!-- Logo -->
          <a routerLink="/" class="flex items-center gap-2">
            <!-- <div class="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <span class="material-icons text-white text-lg">smartphone</span>
            </div> -->
            <div class="logo-icon">
              <img src="icons/shop-logo.png" alt="logo" class="logo-img">
            </div>
            
            <span class="font-bold text-xl tracking-tight">Phone <span class="gradient-text">Shop</span></span>
          </a>

          <!-- Desktop Nav -->
          <div class="hidden lg:flex items-center gap-1">
            <a routerLink="/" routerLinkActive="text-primary font-semibold" [routerLinkActiveOptions]="{exact: true}" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-all">Home</a>
            <a routerLink="/shop" routerLinkActive="text-primary font-semibold" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-all">Shop</a>

            <a routerLink="/about" routerLinkActive="text-primary font-semibold" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-all">About</a>
            <a routerLink="/contact" routerLinkActive="text-primary font-semibold" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-all">Contact</a>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-2">
            <!-- Search -->
            <button (click)="store.toggleSearch()" class="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-all" aria-label="Search">
              <span class="material-icons text-gray-600">search</span>
            </button>
            
            <!-- Wishlist -->
            <a routerLink="/wishlist" class="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-all" aria-label="Wishlist">
              <span class="material-icons text-gray-600">favorite_border</span>
              @if (wishlist.count() > 0) {
                <span class="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-error text-white text-[10px] font-bold flex items-center justify-center">{{wishlist.count()}}</span>
              }
            </a>

            <!-- Cart -->
            <button (click)="store.toggleCartDrawer()" class="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-all" aria-label="Cart">
              <span class="material-icons text-gray-600">shopping_bag</span>
              @if (cart.itemCount() > 0) {
                <span class="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">{{cart.itemCount()}}</span>
              }
            </button>

            <!-- User Menu -->
            @if (auth.isAuthenticated()) {
              <div class="relative group">
                <button class="w-10 h-10 flex items-center justify-center rounded-xl bg-primary/10 text-primary font-semibold text-sm hover:bg-primary/20 transition-all overflow-hidden">
                  @if (auth.user()?.avatar) {
                    <img [src]="auth.user()?.avatar" alt="" class="w-full h-full object-cover">
                  } @else {
                    {{auth.user()?.firstName?.[0]}}{{auth.user()?.lastName?.[0]}}
                  }
                </button>
                <div class="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div class="p-2">
                    <a routerLink="/account" class="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-50">Dashboard</a>
                    <a routerLink="/account/orders" class="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-50">My Orders</a>
                    <a routerLink="/wishlist" class="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-50">Wishlist</a>
                    @if (auth.user()?.role === 'admin') {
                      <a routerLink="/admin" class="flex items-center gap-3 px-3 py-2 text-sm text-primary rounded-lg hover:bg-primary/5">Admin Panel</a>
                    }
                    <hr class="my-1">
                    <button (click)="auth.logout(); $event.stopPropagation()" class="w-full flex items-center gap-3 px-3 py-2 text-sm text-error rounded-lg hover:bg-error/5">Logout</button>
                  </div>
                </div>
              </div>
            } @else {
              <a routerLink="/auth/login" class="btn-primary text-sm px-4 py-2 hidden sm:inline-flex">Sign In</a>
            }

            <!-- Mobile Menu Toggle -->
            <button (click)="store.toggleMobileMenu()" class="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-all" aria-label="Menu">
              <span class="material-icons text-gray-600">{{store.mobileMenuOpen() ? 'close' : 'menu'}}</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  `,
  styles: [`
    :host { display: contents; }
    .logo-icon 
    {
      width: 60px; 
      height: 60px; 
      display: flex;
      align-items: center; 
      justify-content: center;
     
    }
    .logo-img 
    { 
      width: 100%; 
      height: 100%; 
      object-fit: contain; 
    }
  `]
})
export class NavbarComponent {
  cart = inject(CartService);
  wishlist = inject(WishlistService);
  auth = inject(AuthService);
  store = inject(AppStore);
  scrolled = false;

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.scrolled = window.scrollY > 20;
      });
    }
  }
}
