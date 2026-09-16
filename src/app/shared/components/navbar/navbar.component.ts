import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';
import { AuthService } from '../../../services/auth.service';
import { LanguageService } from '../../../services/language.service';
import { AppStore } from '../../../stores/app.store';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass],
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
            [ngClass]="scrolled() ? 'bg-white/95 backdrop-blur-2xl shadow-md border-b border-gray-200/80' : 'bg-white/85 backdrop-blur-xl border-b border-gray-100/80'">
      <nav class="page-container">
        <div class="flex items-center justify-between h-16 md:h-20">
          
          <!-- Brand Logo -->
          <a routerLink="/" class="flex items-center gap-2.5 group">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center p-1.5 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <img src="icons/shop-logo.png" alt="PhoneHub" class="w-full h-full object-contain">
            </div>
            <span class="font-black text-xl tracking-tight text-gray-950">
              Phone<span class="gradient-text">Hub</span>
            </span>
          </a>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex items-center gap-1.5 bg-gray-100/60 p-1 rounded-2xl border border-gray-200/50">
            <a routerLink="/"
               routerLinkActive="bg-white text-primary font-bold shadow-sm"
               [routerLinkActiveOptions]="{exact: true}"
               class="px-4 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-950 rounded-xl transition-all">
              {{ lang.t('nav.home') }}
            </a>
            <a routerLink="/shop"
               routerLinkActive="bg-white text-primary font-bold shadow-sm"
               class="px-4 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-950 rounded-xl transition-all">
              {{ lang.t('nav.shop') }}
            </a>
            <a routerLink="/about"
               routerLinkActive="bg-white text-primary font-bold shadow-sm"
               class="px-4 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-950 rounded-xl transition-all">
              {{ lang.t('nav.about') }}
            </a>
            <a routerLink="/contact"
               routerLinkActive="bg-white text-primary font-bold shadow-sm"
               class="px-4 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-950 rounded-xl transition-all">
              {{ lang.t('nav.contact') }}
            </a>
          </div>

          <!-- Quick Action Center -->
          <div class="flex items-center gap-1.5 sm:gap-2.5">
            
            <!-- Language Switcher Segmented Control -->
            <div class="flex items-center p-0.5 bg-gray-100 rounded-xl border border-gray-200/70 text-xs font-bold shadow-xs">
              <button (click)="lang.setLanguage('en')"
                      [ngClass]="lang.currentLang() === 'en' ? 'bg-white text-primary font-black shadow-xs' : 'text-gray-500 hover:text-gray-800'"
                      class="px-2 py-1 rounded-lg transition-all flex items-center gap-1 text-[11px]"
                      title="Switch to English">
                <span>🇺🇸</span>
                <span>EN</span>
              </button>
              <button (click)="lang.setLanguage('kh')"
                      [ngClass]="lang.currentLang() === 'kh' ? 'bg-white text-primary font-black shadow-xs' : 'text-gray-500 hover:text-gray-800'"
                      class="px-2 py-1 rounded-lg transition-all flex items-center gap-1 text-[11px]"
                      title="ប្តូរទៅជាភាសាខ្មែរ">
                <span>🇰🇭</span>
                <span>KH</span>
              </button>
            </div>

            <!-- Interactive Search Trigger Pill -->
            <button (click)="store.toggleSearch()"
                    class="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-100/80 hover:bg-gray-100 text-gray-500 hover:text-gray-900 border border-gray-200/60 text-xs font-medium transition-all"
                    aria-label="Search">
              <span class="material-icons text-base">search</span>
              <span class="hidden md:inline text-gray-400">{{ lang.t('nav.search_short') }}</span>
              <kbd class="hidden md:inline px-1.5 py-0.5 rounded text-[10px] bg-white border border-gray-200 text-gray-400 font-mono shadow-xs">⌘K</kbd>
            </button>
            
            <!-- Wishlist Button -->
            <a routerLink="/wishlist"
               class="relative w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200/60 text-gray-700 hover:text-rose-500 transition-all"
               [title]="lang.t('nav.wishlist')"
               aria-label="Wishlist">
              <span class="material-icons text-xl">favorite_border</span>
              @if (wishlist.count() > 0) {
                <span class="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center shadow-md animate-scaleIn">
                  {{wishlist.count()}}
                </span>
              }
            </a>

            <!-- Cart Button -->
            <button (click)="store.toggleCartDrawer()"
                    class="relative w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200/60 text-gray-700 hover:text-primary transition-all"
                    [title]="lang.t('nav.cart')"
                    aria-label="Shopping Cart">
              <span class="material-icons text-xl">shopping_bag</span>
              @if (cart.itemCount() > 0) {
                <span class="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center shadow-md animate-scaleIn">
                  {{cart.itemCount()}}
                </span>
              }
            </button>

            <!-- User Menu -->
            @if (auth.isAuthenticated()) {
              <div class="relative group">
                <button class="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-50 border border-blue-200/60 text-primary font-bold text-xs hover:bg-blue-100 transition-all overflow-hidden shadow-xs">
                  @if (auth.user()?.avatar) {
                    <img [src]="auth.user()?.avatar" alt="Avatar" class="w-full h-full object-cover">
                  } @else {
                    {{auth.user()?.firstName?.[0]}}{{auth.user()?.lastName?.[0]}}
                  }
                </button>
                <div class="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-2 z-50">
                  <div class="px-3 py-2 border-b border-gray-100 mb-1">
                    <p class="text-xs font-bold text-gray-900">{{auth.user()?.firstName}} {{auth.user()?.lastName}}</p>
                    <p class="text-[11px] text-gray-400 truncate">{{auth.user()?.email}}</p>
                  </div>
                  <a routerLink="/account" class="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                    <span class="material-icons text-base text-gray-400">person</span>
                    <span>{{ lang.t('nav.my_profile') }}</span>
                  </a>
                  <a routerLink="/orders" class="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                    <span class="material-icons text-base text-gray-400">receipt_long</span>
                    <span>{{ lang.t('nav.order_history') }}</span>
                  </a>
                  <a routerLink="/wishlist" class="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                    <span class="material-icons text-base text-gray-400">favorite</span>
                    <span>{{ lang.t('nav.my_wishlist') }}</span>
                  </a>
                  @if (auth.user()?.role === 'admin') {
                    <a routerLink="/admin" class="flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-primary rounded-xl hover:bg-blue-50 transition-colors">
                      <span class="material-icons text-base text-primary">admin_panel_settings</span>
                      <span>{{ lang.t('nav.admin_dashboard') }}</span>
                    </a>
                  }
                  <div class="my-1 border-t border-gray-100"></div>
                  <button (click)="auth.logout(); $event.stopPropagation()"
                          class="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 rounded-xl hover:bg-rose-50 transition-colors">
                    <span class="material-icons text-base text-rose-500">logout</span>
                    <span>{{ lang.t('nav.sign_out') }}</span>
                  </button>
                </div>
              </div>
            } @else {
              <a routerLink="/auth/login"
                 class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gray-950 hover:bg-primary text-white text-xs font-bold transition-all shadow-sm active:scale-95">
                <span class="material-icons text-sm">login</span>
                <span>{{ lang.t('nav.sign_in') }}</span>
              </a>
            }

            <!-- Mobile Menu Toggle Button -->
            <button (click)="store.toggleMobileMenu()"
                    class="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100/80 text-gray-700 hover:bg-gray-200 transition-all"
                    aria-label="Toggle Mobile Menu">
              <span class="material-icons">{{store.mobileMenuOpen() ? 'close' : 'menu'}}</span>
            </button>

          </div>
        </div>

        <!-- Mobile Drawer Menu -->
        @if (store.mobileMenuOpen()) {
          <div class="lg:hidden py-4 border-t border-gray-100 space-y-3 animate-fadeIn">
            <div class="grid grid-cols-2 gap-2">
              <a routerLink="/"
                 (click)="store.toggleMobileMenu()"
                 routerLinkActive="bg-primary/10 text-primary font-bold"
                 [routerLinkActiveOptions]="{exact: true}"
                 class="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50">
                <span class="material-icons text-base">home</span>
                <span>{{ lang.t('nav.home') }}</span>
              </a>
              <a routerLink="/shop"
                 (click)="store.toggleMobileMenu()"
                 routerLinkActive="bg-primary/10 text-primary font-bold"
                 class="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50">
                <span class="material-icons text-base">storefront</span>
                <span>{{ lang.t('nav.shop') }}</span>
              </a>
              <a routerLink="/about"
                 (click)="store.toggleMobileMenu()"
                 routerLinkActive="bg-primary/10 text-primary font-bold"
                 class="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50">
                <span class="material-icons text-base">info</span>
                <span>{{ lang.t('nav.about') }}</span>
              </a>
              <a routerLink="/contact"
                 (click)="store.toggleMobileMenu()"
                 routerLinkActive="bg-primary/10 text-primary font-bold"
                 class="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50">
                <span class="material-icons text-base">mail</span>
                <span>{{ lang.t('nav.contact') }}</span>
              </a>
            </div>

            <div class="pt-2 border-t border-gray-100 flex items-center justify-between">
              <span class="text-xs font-medium text-gray-500">{{ lang.t('nav.language') }}:</span>
              <div class="flex items-center p-0.5 bg-gray-100 rounded-xl border border-gray-200/70 text-xs font-bold">
                <button (click)="lang.setLanguage('en')"
                        [ngClass]="lang.currentLang() === 'en' ? 'bg-white text-primary font-black shadow-xs' : 'text-gray-500'"
                        class="px-2.5 py-1 rounded-lg text-xs flex items-center gap-1">
                  <span>🇺🇸</span>
                  <span>EN</span>
                </button>
                <button (click)="lang.setLanguage('kh')"
                        [ngClass]="lang.currentLang() === 'kh' ? 'bg-white text-primary font-black shadow-xs' : 'text-gray-500'"
                        class="px-2.5 py-1 rounded-lg text-xs flex items-center gap-1">
                  <span>🇰🇭</span>
                  <span>KH</span>
                </button>
              </div>
            </div>

            @if (!auth.isAuthenticated()) {
              <a routerLink="/auth/login"
                 (click)="store.toggleMobileMenu()"
                 class="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gray-950 text-white font-bold text-xs shadow-sm">
                <span class="material-icons text-sm">login</span>
                <span>{{ lang.t('nav.sign_in') }}</span>
              </a>
            }
          </div>
        }
      </nav>
    </header>
  `,
  styles: [`:host { display: contents; }`]
})
export class NavbarComponent implements OnInit, OnDestroy {
  cart = inject(CartService);
  wishlist = inject(WishlistService);
  auth = inject(AuthService);
  lang = inject(LanguageService);
  store = inject(AppStore);
  scrolled = signal(false);

  private scrollListener = () => {
    this.scrolled.set(window.scrollY > 20);
  };

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', this.scrollListener, { passive: true });
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }
}
