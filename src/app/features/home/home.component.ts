import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass, CurrencyPipe } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { LanguageService } from '../../services/language.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Product } from '../../models/product.model';
import { CATEGORIES, BRANDS } from '../../shared/constants/app.constants';

interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  role: string;
  content: string;
  rating: number;
}

interface HeroSlide {
  id: string;
  brand: string;
  brandBadge: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  thumbnail: string;
  price: number;
  originalPrice: number;
  saveAmount: number;
  link: string;
  bgGradient: string;
  accentGlow: string;
  badgeStyle: string;
  accentText: string;
  buttonGradient: string;
  specs: { icon: string; label: string; value: string }[];
  colors: { name: string; hex: string }[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgClass, CurrencyPipe, ProductCardComponent],
  template: `
    <!-- HERO SHOWCASE SLIDER -->
    <section class="relative bg-slate-950 text-white overflow-hidden select-none">
      <!-- Background Ambient Glow Mesh -->
      <div class="absolute inset-0 pointer-events-none opacity-40">
        <div class="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full blur-[140px] transition-colors duration-1000"
             [ngClass]="slides[currentSlide].accentGlow"></div>
        <div class="absolute -bottom-32 -right-32 w-[550px] h-[550px] rounded-full blur-[140px] bg-blue-600/20"></div>
        <div class="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <!-- Main Slider Area -->
      <div class="relative page-container pt-8 pb-16 md:pt-14 md:pb-20 min-h-[640px] lg:min-h-[720px] flex flex-col justify-between">
        @for (slide of slides; track slide.id; let i = $index) {
          @if (currentSlide === i) {
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-fadeIn my-auto">
              
              <!-- Left Column: Device Story & Specs -->
              <div class="lg:col-span-7 flex flex-col items-start z-10">
                <!-- Brand / Category Badge -->
                <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold tracking-wider uppercase mb-5 backdrop-blur-md transition-all shadow-sm"
                     [ngClass]="slide.badgeStyle">
                  <span class="w-2 h-2 rounded-full animate-ping" [style.backgroundColor]="slide.colors[0].hex"></span>
                  <span>{{slide.brandBadge}}</span>
                </div>

                <!-- Hero Title -->
                <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] mb-3 text-white">
                  {{slide.title}}
                </h1>

                <!-- Tagline -->
                <p class="text-base sm:text-xl font-semibold mb-4 text-slate-300">
                  {{slide.tagline}}
                </p>

                <!-- Short Compelling Description -->
                <p class="text-sm sm:text-base text-slate-400 max-w-xl mb-6 leading-relaxed">
                  {{slide.description}}
                </p>

                <!-- Key Tech Specs Chips -->
                <div class="grid grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-lg mb-7">
                  @for (spec of slide.specs; track spec.label) {
                    <div class="p-2.5 sm:p-3 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
                      <div class="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
                        <span class="material-icons text-sm" [ngClass]="slide.accentText">{{spec.icon}}</span>
                        <span class="truncate">{{spec.label}}</span>
                      </div>
                      <p class="text-xs sm:text-sm font-bold text-white truncate">{{spec.value}}</p>
                    </div>
                  }
                </div>

                <!-- Color Options Selection -->
                <div class="flex items-center gap-3 mb-8">
                  <span class="text-xs uppercase font-bold text-slate-400 tracking-wider">{{ lang.t('hero.color') }}:</span>
                  <div class="flex items-center gap-2">
                    @for (color of slide.colors; track color.name; let cIdx = $index) {
                      <button (click)="selectColor(i, cIdx)"
                              class="w-5 h-5 rounded-full border-2 transition-all duration-200 hover:scale-125 focus:outline-none"
                              [ngClass]="selectedColorIdx[i] === cIdx ? 'border-white ring-2 ring-blue-400/50 scale-110' : 'border-transparent opacity-80 hover:opacity-100'"
                              [style.backgroundColor]="color.hex"
                              [title]="color.name">
                      </button>
                    }
                  </div>
                  <span class="text-xs text-slate-300 font-medium">
                    {{slide.colors[selectedColorIdx[i] || 0].name}}
                  </span>
                </div>

                <!-- Pricing & CTA Actions -->
                <div class="flex flex-wrap items-center gap-4 sm:gap-6 w-full">
                  <!-- Price Tag -->
                  <div class="flex flex-col">
                    <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{{ lang.t('hero.starting_at') }}</span>
                    <div class="flex items-baseline gap-2">
                      <span class="text-2xl sm:text-3xl font-black text-white">{{slide.price | currency}}</span>
                      <span class="text-sm text-slate-500 line-through">{{slide.originalPrice | currency}}</span>
                      <span class="text-xs font-extrabold text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                        {{ lang.t('flash.save') }} {{slide.saveAmount | currency}}
                      </span>
                    </div>
                  </div>

                  <!-- CTAs -->
                  <div class="flex items-center gap-3 ml-auto sm:ml-0">
                    <a [routerLink]="slide.link"
                       class="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-xl font-bold text-white shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                       [ngClass]="slide.buttonGradient">
                      <span>{{ lang.t('hero.explore_specs') }}</span>
                      <span class="material-icons text-lg">arrow_forward</span>
                    </a>
                    <a routerLink="/shop"
                       class="hidden sm:inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 font-semibold text-sm transition-all">
                      <span>{{ lang.t('flash.view_all') }}</span>
                    </a>
                  </div>
                </div>

                <!-- Trust Micro-pills -->
                <div class="flex flex-wrap items-center gap-4 mt-6 pt-5 border-t border-slate-800/80 text-xs text-slate-400">
                  <span class="flex items-center gap-1"><span class="material-icons text-emerald-400 text-sm">check_circle</span> {{ lang.t('flash.in_stock') }}</span>
                  <span class="flex items-center gap-1"><span class="material-icons text-emerald-400 text-sm">verified</span> {{ lang.t('trust.warranty_title') }}</span>
                  <span class="flex items-center gap-1"><span class="material-icons text-emerald-400 text-sm">local_shipping</span> {{ lang.t('trust.delivery_title') }}</span>
                </div>
              </div>

              <!-- Right Column: PICTURE FITTED SHOWCASE PEDESTAL -->
              <div class="lg:col-span-5 relative flex items-center justify-center pt-4 lg:pt-0">
                <!-- Glowing Ambient Center Aura -->
                <div class="absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full blur-3xl opacity-70 animate-pulse-glow pointer-events-none"
                     [ngClass]="slide.accentGlow"></div>

                <!-- Showcase Glass Pedestal Base -->
                <div class="absolute bottom-2 w-48 sm:w-72 h-8 rounded-full bg-gradient-to-r from-transparent via-white/15 to-transparent blur-md"></div>
                
                <!-- The Device Image: FITTED 100% WITHOUT CLIPPING -->
                <div class="relative z-10 w-full flex items-center justify-center p-2 sm:p-4">
                  <img [src]="slide.image"
                       [alt]="slide.title"
                       class="max-h-[320px] sm:max-h-[420px] lg:max-h-[500px] w-auto max-w-full object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)] animate-float transition-all duration-500 hover:scale-105"
                       loading="eager">
                </div>

                <!-- Floating Spec Bubble 1 -->
                <div class="hidden sm:flex absolute -top-2 left-2 lg:-left-6 z-20 items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-700/60 text-white shadow-2xl">
                  <span class="material-icons text-base" [ngClass]="slide.accentText">{{slide.specs[0].icon}}</span>
                  <div class="leading-tight">
                    <p class="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">{{slide.specs[0].label}}</p>
                    <p class="text-xs font-extrabold text-white">{{slide.specs[0].value}}</p>
                  </div>
                </div>

                <!-- Floating Spec Bubble 2 -->
                <div class="hidden sm:flex absolute bottom-8 right-2 lg:-right-4 z-20 items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-700/60 text-white shadow-2xl">
                  <span class="material-icons text-base" [ngClass]="slide.accentText">{{slide.specs[1].icon}}</span>
                  <div class="leading-tight">
                    <p class="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">{{slide.specs[1].label}}</p>
                    <p class="text-xs font-extrabold text-white">{{slide.specs[1].value}}</p>
                  </div>
                </div>
              </div>

            </div>
          }
        }

        <!-- BOTTOM INTERACTIVE PICTURE TABS (Satisfies "slide should add picture to fiting it") -->
        <div class="relative z-20 pt-8 mt-6 border-t border-slate-800/80">
          <div class="flex flex-col md:flex-row items-center justify-between gap-4">
            
            <!-- Picture Thumbnail Switchers -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full md:w-auto flex-1 max-w-4xl">
              @for (slide of slides; track slide.id; let idx = $index) {
                <button (click)="goToSlide(idx)"
                        class="group text-left p-2 sm:p-2.5 rounded-xl border transition-all duration-300 flex items-center gap-3 relative overflow-hidden backdrop-blur-sm"
                        [ngClass]="currentSlide === idx 
                          ? 'bg-slate-900 border-slate-600 shadow-lg shadow-black/40 ring-1 ring-white/20' 
                          : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-900/70 hover:border-slate-700 opacity-70 hover:opacity-100'">
                  
                  <!-- Thumbnail Image: Cleanly Fitted -->
                  <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-slate-900/90 border border-slate-800 p-1 flex items-center justify-center flex-shrink-0">
                    <img [src]="slide.thumbnail"
                         [alt]="slide.title"
                         class="w-full h-full object-contain group-hover:scale-110 transition-transform">
                  </div>

                  <!-- Text Info -->
                  <div class="flex flex-col min-w-0 flex-1">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">{{slide.brand}}</span>
                    <span class="text-xs sm:text-sm font-bold text-white truncate">{{slide.title}}</span>
                    <span class="text-[11px] font-semibold" [ngClass]="slide.accentText">{{slide.price | currency}}</span>
                  </div>

                  <!-- Live Progress Bar on Active Tab -->
                  @if (currentSlide === idx) {
                    <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-800 overflow-hidden">
                      <div class="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-100 ease-linear"
                           [style.width.%]="progressPercent"></div>
                    </div>
                  }
                </button>
              }
            </div>

            <!-- Arrow Navigation Buttons -->
            <div class="flex items-center gap-2 self-end md:self-center flex-shrink-0">
              <button (click)="prevSlide()"
                      class="w-10 h-10 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-md"
                      aria-label="Previous Slide">
                <span class="material-icons text-lg">chevron_left</span>
              </button>
              <div class="px-3 text-xs font-mono font-bold text-slate-400">
                0{{currentSlide + 1}} / 0{{slides.length}}
              </div>
              <button (click)="nextSlide()"
                      class="w-10 h-10 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-md"
                      aria-label="Next Slide">
                <span class="material-icons text-lg">chevron_right</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>

    <!-- TRUST / VALUE PROPOSITION STRIP -->
    <section class="border-b border-gray-200/80 bg-white">
      <div class="page-container py-8">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          
          <div class="flex items-center gap-4 group">
            <div class="w-12 h-12 rounded-2xl bg-blue-50 text-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
              <span class="material-icons text-2xl">local_shipping</span>
            </div>
            <div>
              <h4 class="text-sm font-bold text-gray-900">{{ lang.t('trust.delivery_title') }}</h4>
              <p class="text-xs text-gray-500 mt-0.5">{{ lang.t('trust.delivery_desc') }}</p>
            </div>
          </div>

          <div class="flex items-center gap-4 group">
            <div class="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
              <span class="material-icons text-2xl">verified_user</span>
            </div>
            <div>
              <h4 class="text-sm font-bold text-gray-900">{{ lang.t('trust.genuine_title') }}</h4>
              <p class="text-xs text-gray-500 mt-0.5">{{ lang.t('trust.genuine_desc') }}</p>
            </div>
          </div>

          <div class="flex items-center gap-4 group">
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-sm">
              <span class="material-icons text-2xl">autorenew</span>
            </div>
            <div>
              <h4 class="text-sm font-bold text-gray-900">{{ lang.t('trust.warranty_title') }}</h4>
              <p class="text-xs text-gray-500 mt-0.5">{{ lang.t('trust.warranty_desc') }}</p>
            </div>
          </div>

          <div class="flex items-center gap-4 group">
            <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300 shadow-sm">
              <span class="material-icons text-2xl">headset_mic</span>
            </div>
            <div>
              <h4 class="text-sm font-bold text-gray-900">{{ lang.t('trust.support_title') }}</h4>
              <p class="text-xs text-gray-500 mt-0.5">{{ lang.t('trust.support_desc') }}</p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- EXPLORE CATEGORIES -->
    <section class="section-padding bg-[#fafbfe]">
      <div class="page-container">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div class="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-1.5">
              <span class="material-icons text-base">category</span>
              Curated Collections
            </div>
            <h2 class="section-title">Shop by Category</h2>
            <p class="section-subtitle">Find premium tech tailored to your lifestyle</p>
          </div>
          <a routerLink="/shop" class="btn-ghost text-sm font-semibold">
            <span>Browse All Categories</span>
            <span class="material-icons text-base">arrow_forward</span>
          </a>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          @for (cat of categoryCards; track cat.slug) {
            <a [routerLink]="['/shop']" [queryParams]="{category: cat.slug}"
               class="group relative p-5 rounded-2xl bg-white border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-primary/40 -translate-y-0 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center">
              <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-3.5 transition-all duration-300 group-hover:scale-110 shadow-sm"
                   [ngClass]="cat.bg">
                <span class="material-icons text-2xl" [ngClass]="cat.iconColor">{{cat.icon}}</span>
              </div>
              <h3 class="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">{{cat.name}}</h3>
              <p class="text-xs text-gray-400 mt-1 font-medium">{{cat.itemCount}} Models</p>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- FLASH SALE SECTION WITH CYBER COUNTDOWN -->
    @if (flashSales().length > 0) {
      <section class="section-padding bg-white border-y border-gray-100">
        <div class="page-container">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-black tracking-wider uppercase">
                  <span class="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span>
                  {{ lang.t('flash.title') }}
                </span>
                <span class="text-xs text-rose-600 font-bold">Limited Quantities Available</span>
              </div>
              <h2 class="section-title">{{ lang.t('flash.ends_in') }}</h2>
              <p class="section-subtitle">{{ lang.t('flash.subtitle') }}</p>
            </div>

            <!-- Modern Digital Countdown Timer -->
            <div class="flex items-center gap-3 bg-slate-950 p-3.5 sm:p-4 rounded-2xl text-white shadow-xl shadow-slate-900/10 border border-slate-800">
              <div class="flex items-center gap-1 text-rose-400 text-xs font-bold uppercase tracking-wider mr-2 hidden sm:flex">
                <span class="material-icons text-lg animate-pulse">timer</span>
                <span>{{ lang.t('flash.ends_in') }}:</span>
              </div>
              <div class="flex items-center gap-1.5">
                <div class="flex flex-col items-center min-w-[42px] px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span class="text-lg font-black font-mono text-white leading-none">{{hours.toString().padStart(2, '0')}}</span>
                  <span class="text-[9px] font-bold text-slate-400 uppercase mt-1">{{ lang.t('flash.hours') }}</span>
                </div>
                <span class="text-slate-500 font-bold text-lg">:</span>
                <div class="flex flex-col items-center min-w-[42px] px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span class="text-lg font-black font-mono text-white leading-none">{{minutes.toString().padStart(2, '0')}}</span>
                  <span class="text-[9px] font-bold text-slate-400 uppercase mt-1">{{ lang.t('flash.mins') }}</span>
                </div>
                <span class="text-slate-500 font-bold text-lg">:</span>
                <div class="flex flex-col items-center min-w-[42px] px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span class="text-lg font-black font-mono text-rose-400 leading-none">{{seconds.toString().padStart(2, '0')}}</span>
                  <span class="text-[9px] font-bold text-rose-400 uppercase mt-1">{{ lang.t('flash.secs') }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Flash Sale Products Grid -->
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            @for (product of flashSales(); track product.id) {
              <app-product-card [product]="product" />
            }
          </div>
        </div>
      </section>
    }

    <!-- DUAL SPOTLIGHT ECOSYSTEM BANNERS -->
    <section class="section-padding bg-[#fafbfe]">
      <div class="page-container">
        <div class="grid md:grid-cols-2 gap-6 lg:gap-8">
          
          <!-- Spotlight 1: Apple Ecosystem -->
          <div class="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-8 sm:p-10 text-white shadow-xl flex flex-col justify-between min-h-[360px] group border border-slate-800">
            <div class="absolute -right-12 -bottom-12 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
            
            <div class="relative z-10">
              <span class="px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/30">
                Apple Ecosystem
              </span>
              <h3 class="text-2xl sm:text-3xl font-black mt-4 mb-2 tracking-tight">iPad Pro 13" M4 & AirPods Pro 3</h3>
              <p class="text-sm text-slate-300 max-w-sm">
                Uncompromising OLED performance, studio acoustics, and next-gen active noise cancellation.
              </p>
            </div>

            <div class="relative z-10 pt-6 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-400 block font-medium">Bundle Price from</span>
                <span class="text-2xl font-black text-white">$1,299</span>
              </div>
              <a routerLink="/shop" [queryParams]="{brand: 'Apple'}"
                 class="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs hover:bg-slate-100 active:scale-95 transition-all shadow-lg flex items-center gap-1.5">
                <span>Shop Apple</span>
                <span class="material-icons text-sm">arrow_forward</span>
              </a>
            </div>
          </div>

          <!-- Spotlight 2: Samsung Galaxy AI -->
          <div class="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950/60 to-slate-900 p-8 sm:p-10 text-white shadow-xl flex flex-col justify-between min-h-[360px] group border border-slate-800">
            <div class="absolute -right-12 -bottom-12 w-80 h-80 rounded-full bg-purple-500/15 blur-3xl pointer-events-none"></div>
            
            <div class="relative z-10">
              <span class="px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Galaxy AI World
              </span>
              <h3 class="text-2xl sm:text-3xl font-black mt-4 mb-2 tracking-tight">Galaxy Watch 7 Pro & Tab S10</h3>
              <p class="text-sm text-slate-300 max-w-sm">
                BioActive health metrics meets Dynamic AMOLED 2X productivity with embedded AI assistants.
              </p>
            </div>

            <div class="relative z-10 pt-6 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-400 block font-medium">Galaxy Suite from</span>
                <span class="text-2xl font-black text-white">$449</span>
              </div>
              <a routerLink="/shop" [queryParams]="{brand: 'Samsung'}"
                 class="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs hover:bg-slate-100 active:scale-95 transition-all shadow-lg flex items-center gap-1.5">
                <span>Shop Galaxy</span>
                <span class="material-icons text-sm">arrow_forward</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- FEATURED PRODUCTS -->
    <section class="section-padding bg-white">
      <div class="page-container">
        <div class="flex items-center justify-between mb-10">
          <div>
            <div class="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-1.5">
              <span class="material-icons text-base">star</span>
              Flagship Picks
            </div>
            <h2 class="section-title">{{ lang.t('home.featured_title') }}</h2>
            <p class="section-subtitle">{{ lang.t('home.featured_subtitle') }}</p>
          </div>
          <a routerLink="/shop" class="btn-ghost text-sm font-semibold hidden sm:inline-flex">
            <span>{{ lang.t('flash.view_all') }}</span>
            <span class="material-icons text-base">arrow_forward</span>
          </a>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          @for (product of featuredProducts(); track product.id) {
            <app-product-card [product]="product" />
          }
        </div>
      </div>
    </section>

    <!-- BEST SELLERS -->
    @if (bestSellers().length > 0) {
      <section class="section-padding bg-[#fafbfe] border-t border-gray-100">
        <div class="page-container">
          <div class="flex items-center justify-between mb-10">
            <div>
              <div class="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-1.5">
                <span class="material-icons text-base">trending_up</span>
                Crowd Favorites
              </div>
              <h2 class="section-title">Best Sellers This Month</h2>
              <p class="section-subtitle">The most popular phones trusted by thousands of happy buyers</p>
            </div>
            <a routerLink="/shop" [queryParams]="{sort: 'popular'}" class="btn-ghost text-sm font-semibold hidden sm:inline-flex">
              <span>View All Best Sellers</span>
              <span class="material-icons text-base">arrow_forward</span>
            </a>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            @for (product of bestSellers(); track product.id) {
              <app-product-card [product]="product" />
            }
          </div>
        </div>
      </section>
    }

    <!-- POPULAR BRANDS -->
    <section class="section-padding bg-white border-t border-gray-100">
      <div class="page-container">
        <div class="text-center max-w-xl mx-auto mb-12">
          <h2 class="section-title">{{ lang.t('home.brands_title') }}</h2>
          <p class="section-subtitle">{{ lang.t('home.brands_subtitle') }}</p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          @for (brand of brandShowcase; track brand.name) {
            <a [routerLink]="['/shop']" [queryParams]="{brand: brand.name}"
               class="p-5 rounded-2xl border border-gray-200/80 bg-white hover:border-primary/50 hover:shadow-lg -translate-y-0 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center gap-2 group">
              <div class="w-12 h-12 rounded-xl bg-slate-50 border border-gray-100 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span class="font-black text-sm tracking-wider">{{brand.name.substring(0, 2).toUpperCase()}}</span>
              </div>
              <span class="text-xs font-bold text-gray-800 group-hover:text-primary transition-colors">{{brand.name}}</span>
              <span class="text-[10px] text-gray-400 font-medium">{{brand.models}}</span>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section-padding bg-[#fafbfe] border-t border-gray-100">
      <div class="page-container">
        <div class="text-center max-w-xl mx-auto mb-12">
          <div class="flex items-center justify-center gap-1 text-amber-500 mb-2">
            @for (i of [1,2,3,4,5]; track i) {
              <span class="material-icons text-lg">star</span>
            }
          </div>
          <h2 class="section-title">Loved by Tech Lovers</h2>
          <p class="section-subtitle">Real experiences from genuine verified customers</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          @for (testimonial of testimonials; track testimonial.id) {
            <div class="card p-6 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center gap-0.5 text-amber-400">
                    @for (star of [1,2,3,4,5]; track star) {
                      <span class="material-icons text-sm">star</span>
                    }
                  </div>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                    Verified Buyer
                  </span>
                </div>
                <p class="text-sm text-gray-600 leading-relaxed italic mb-6">
                  "{{testimonial.content}}"
                </p>
              </div>

              <div class="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                  {{testimonial.name[0]}}
                </div>
                <div>
                  <h4 class="text-sm font-bold text-gray-900">{{testimonial.name}}</h4>
                  <p class="text-xs text-gray-400">{{testimonial.role}}</p>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- VIP NEWSLETTER -->
    <section class="section-padding bg-slate-950 text-white relative overflow-hidden">
      <div class="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-purple-600/15 blur-3xl pointer-events-none"></div>

      <div class="page-container relative z-10">
        <div class="max-w-2xl mx-auto text-center">
          <span class="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4 inline-block">
            VIP Insider Club
          </span>
          <h2 class="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
            Get $50 Off Your First Flagship
          </h2>
          <p class="text-slate-400 text-sm sm:text-base mb-8 max-w-lg mx-auto">
            Subscribe for exclusive drop alerts, private flash sales, and early access to newly released smartphones.
          </p>

          <div class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email"
                   placeholder="Enter your email address"
                   class="flex-1 px-5 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all">
            <button class="px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm hover:opacity-95 active:scale-95 transition-all shadow-lg shadow-blue-600/25 whitespace-nowrap">
              Join VIP
            </button>
          </div>
          <p class="text-[11px] text-slate-500 mt-4">No spam. Only high-priority tech deals. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.99); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-fadeIn {
      animation: fadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1);
    }
    :host { display: contents; }
  `]
})
export default class HomeComponent implements OnInit, OnDestroy {
  private productService = inject(ProductService);
  lang = inject(LanguageService);

  featuredProducts = signal<Product[]>([]);
  newArrivals = signal<Product[]>([]);
  bestSellers = signal<Product[]>([]);
  flashSales = signal<Product[]>([]);
  categories = CATEGORIES;
  brands = BRANDS;
  currentSlide = 0;
  progressPercent = 0;
  selectedColorIdx: number[] = [0, 0, 0, 0];

  hours = 18;
  minutes = 42;
  seconds = 50;

  private slideInterval: any;
  private progressInterval: any;
  private countdownInterval: any;

  categoryCards = [
    { name: 'Smartphones', slug: 'smartphones', icon: 'smartphone', bg: 'bg-blue-50', iconColor: 'text-blue-600', itemCount: 18 },
    { name: 'Tablets & iPads', slug: 'tablets', icon: 'tablet_mac', bg: 'bg-purple-50', iconColor: 'text-purple-600', itemCount: 8 },
    { name: 'Smartwatches', slug: 'smartwatches', icon: 'watch', bg: 'bg-emerald-50', iconColor: 'text-emerald-600', itemCount: 12 },
    { name: 'Earbuds & Audio', slug: 'earbuds', icon: 'headphones', bg: 'bg-amber-50', iconColor: 'text-amber-600', itemCount: 14 },
    { name: 'Fast Chargers', slug: 'chargers', icon: 'bolt', bg: 'bg-rose-50', iconColor: 'text-rose-600', itemCount: 16 },
    { name: 'Cases & Shields', slug: 'cases', icon: 'shield', bg: 'bg-teal-50', iconColor: 'text-teal-600', itemCount: 24 },
  ];

  brandShowcase = [
    { name: 'Apple', models: 'iPhone & iPads' },
    { name: 'Samsung', models: 'Galaxy S & Tabs' },
    { name: 'Google', models: 'Pixel Pro & Watch' },
    { name: 'OnePlus', models: 'Flagships & Buds' },
    { name: 'Xiaomi', models: 'Ultra Series' },
    { name: 'Sony', models: 'Audio & Xperia' },
  ];

  testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: '',
      role: 'Verified iPhone 17 Buyer',
      content: 'Absolutely blown away by the service! My iPhone 17 Pro Max arrived factory sealed next morning. The titanium finish is gorgeous and customer support was responsive.',
      rating: 5
    },
    {
      id: '2',
      name: 'Michael Chen',
      avatar: '',
      role: 'Tech Enthusiast & Creator',
      content: 'Best prices on genuine flagship devices. The Galaxy S26 Ultra camera zoom is insane and the S-Pen integration works flawlessly. Highly recommend PhoneHub!',
      rating: 5
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      avatar: '',
      role: 'Verified Pixel 10 Buyer',
      content: 'Ordered the Google Pixel 10 Pro with an official case bundle. Fast checkout, zero hassle, and authentic warranty documentation included in the box.',
      rating: 5
    },
  ];

  slides: HeroSlide[] = [
    {
      id: '1',
      brand: 'Apple',
      brandBadge: 'Apple Flagship · Next-Gen A18 Pro',
      title: 'iPhone 17 Pro Max',
      tagline: 'Titanium. So Strong. So Light. So Pro.',
      description: 'Crafted from aerospace-grade titanium with the powerful A18 Pro 3nm processor, groundbreaking 48MP Fusion 5x telephoto camera, and Apple Intelligence.',
      image: 'images/products/apple/iphone-17-pro-max-Cosmic-Orange.jpg',
      thumbnail: 'images/products/apple/iphone-17-pro-max-Cosmic-Orange.jpg',
      price: 1099,
      originalPrice: 1199,
      saveAmount: 100,
      link: '/product/iphone-17-pro-max',
      bgGradient: 'from-orange-950/40 via-slate-950 to-slate-950',
      accentGlow: 'bg-orange-500/20',
      badgeStyle: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
      accentText: 'text-orange-400',
      buttonGradient: 'bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 shadow-orange-500/25',
      specs: [
        { icon: 'memory', label: 'Chipset', value: 'A18 Pro (3nm)' },
        { icon: 'photo_camera', label: 'Camera', value: '48MP Fusion 5x' },
        { icon: 'battery_charging_full', label: 'Battery', value: 'Up to 33h Video' }
      ],
      colors: [
        { name: 'Cosmic Orange', hex: '#d35400' },
        { name: 'Natural Titanium', hex: '#d4d0c8' },
        { name: 'Desert Titanium', hex: '#c4a882' },
        { name: 'Black Titanium', hex: '#2d2d30' }
      ]
    },
    {
      id: '2',
      brand: 'Samsung',
      brandBadge: 'Galaxy AI 2.0 · S Pen Built-In',
      title: 'Galaxy S26 Ultra',
      tagline: 'The Ultimate Era of Intelligent Mobile Power',
      description: 'Supercharged by Snapdragon 8 Gen 4 with an unprecedented 200MP Quad-Zoom camera system, embedded S-Pen, and 6.9" Dynamic AMOLED 2X display.',
      image: 'images/products/samsung/Galaxy-S26-Ultra-Blue.jpg',
      thumbnail: 'images/products/samsung/Galaxy-S26-Ultra-Blue.jpg',
      price: 1149,
      originalPrice: 1299,
      saveAmount: 150,
      link: '/product/galaxy-s26-ultra',
      bgGradient: 'from-purple-950/40 via-slate-950 to-slate-950',
      accentGlow: 'bg-purple-500/20',
      badgeStyle: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
      accentText: 'text-purple-400',
      buttonGradient: 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-purple-500/25',
      specs: [
        { icon: 'auto_awesome', label: 'AI Suite', value: 'Galaxy AI 2.0' },
        { icon: 'photo_camera', label: 'Main Lens', value: '200MP Telephoto' },
        { icon: 'edit', label: 'Stylus', value: 'Built-in S-Pen' }
      ],
      colors: [
        { name: 'Cobalt Blue', hex: '#3b5998' },
        { name: 'Titanium Black', hex: '#1c1c1e' },
        { name: 'Silver Frost', hex: '#e3e4e6' },
        { name: 'Violet Gold', hex: '#7e57c2' }
      ]
    },
    {
      id: '3',
      brand: 'Google',
      brandBadge: 'Google Tensor G4 · Gemini AI',
      title: 'Pixel 10 Pro',
      tagline: 'Engineered by Google. Built Entirely for AI.',
      description: 'The premier Google AI phone. Custom Tensor G4 processor, revolutionary 30x Super Res Zoom, 24-hour battery, and 7 years of guaranteed updates.',
      image: 'images/products/google/Google-Pixel-10-Pro.jpg',
      thumbnail: 'images/products/google/Google-Pixel-10-Pro.jpg',
      price: 899,
      originalPrice: 999,
      saveAmount: 100,
      link: '/product/google-pixel-10-pro',
      bgGradient: 'from-sky-950/40 via-slate-950 to-slate-950',
      accentGlow: 'bg-sky-500/20',
      badgeStyle: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
      accentText: 'text-sky-400',
      buttonGradient: 'bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 shadow-sky-500/25',
      specs: [
        { icon: 'smart_toy', label: 'Processor', value: 'Google Tensor G4' },
        { icon: 'lens_blur', label: 'Zoom', value: '30x Super Res' },
        { icon: 'security', label: 'Support', value: '7 Years Drops' }
      ],
      colors: [
        { name: 'Porcelain White', hex: '#ece9e2' },
        { name: 'Obsidian Black', hex: '#222326' },
        { name: 'Hazel Green', hex: '#b5c9ba' }
      ]
    },
    {
      id: '4',
      brand: 'OnePlus',
      brandBadge: 'Snapdragon 8 Gen 4 · 100W Charge',
      title: 'OnePlus 13 Pro',
      tagline: 'Extreme Speed & 5th Gen Hasselblad Camera',
      description: 'Unmatched charging speeds with 100W SUPERVOOC going from 1% to 100% in 25 minutes, paired with studio-grade Hasselblad optical tuning.',
      image: 'images/products/onepluse/oneplus-13pro.jpg',
      thumbnail: 'images/products/onepluse/oneplus-13pro.jpg',
      price: 799,
      originalPrice: 899,
      saveAmount: 100,
      link: '/product/oneplus-13-pro',
      bgGradient: 'from-emerald-950/40 via-slate-950 to-slate-950',
      accentGlow: 'bg-emerald-500/20',
      badgeStyle: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      accentText: 'text-emerald-400',
      buttonGradient: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-emerald-500/25',
      specs: [
        { icon: 'speed', label: 'Chipset', value: 'Snapdragon 8 Gen 4' },
        { icon: 'bolt', label: 'Fast Charge', value: '100W in 25 Min' },
        { icon: 'camera', label: 'Optics', value: 'Hasselblad Gen 5' }
      ],
      colors: [
        { name: 'Emerald Green', hex: '#1e4032' },
        { name: 'Midnight Black', hex: '#18181b' },
        { name: 'Silky White', hex: '#f1f5f9' }
      ]
    }
  ];

  ngOnInit(): void {
    this.productService.getFeaturedProducts().subscribe(products => this.featuredProducts.set(products));
    this.productService.getNewArrivals().subscribe(products => this.newArrivals.set(products));
    this.productService.getBestSellers().subscribe(products => this.bestSellers.set(products));
    this.productService.getFlashSales().subscribe(products => this.flashSales.set(products));
    this.startSlideTimer();
    this.startCountdown();
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
    this.resetSlideTimer();
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.resetSlideTimer();
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.resetSlideTimer();
  }

  selectColor(slideIdx: number, colorIdx: number): void {
    this.selectedColorIdx[slideIdx] = colorIdx;
  }

  private startSlideTimer(): void {
    this.progressPercent = 0;
    const duration = 6000;
    const intervalTime = 50;
    const step = (intervalTime / duration) * 100;

    this.progressInterval = setInterval(() => {
      this.progressPercent += step;
      if (this.progressPercent >= 100) {
        this.nextSlide();
      }
    }, intervalTime);
  }

  private resetSlideTimer(): void {
    if (this.progressInterval) clearInterval(this.progressInterval);
    this.startSlideTimer();
  }

  private clearTimers(): void {
    if (this.slideInterval) clearInterval(this.slideInterval);
    if (this.progressInterval) clearInterval(this.progressInterval);
    if (this.countdownInterval) clearInterval(this.countdownInterval);
  }

  private startCountdown(): void {
    const end = new Date();
    end.setHours(end.getHours() + 18);
    end.setMinutes(end.getMinutes() + 42);

    this.countdownInterval = setInterval(() => {
      const diff = end.getTime() - Date.now();
      if (diff <= 0) return;
      this.hours = Math.floor(diff / 3600000);
      this.minutes = Math.floor((diff % 3600000) / 60000);
      this.seconds = Math.floor((diff % 60000) / 1000);
    }, 1000);
  }
}
