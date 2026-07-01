import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Product } from '../../models/product.model';
import { CATEGORIES, BRANDS } from '../../shared/constants/app.constants';

interface Testimonial {
  id: string; name: string; avatar: string; role: string; content: string; rating: number;
}
interface HeroSlide {
  id: string; title: string; subtitle: string; description: string; image: string; cta: string; link: string; bg: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgClass, ProductCardComponent],
  template: `
    <!-- Hero Slider -->
    <section class="relative overflow-hidden">
      <div class="relative h-[70vh] min-h-[500px] max-h-[700px]">
        @for (slide of slides; track slide.id; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-700" [ngClass]="{'opacity-100': currentSlide === i, 'opacity-0': currentSlide !== i}">
            <div class="absolute inset-0" [ngClass]="slide.bg"></div>
            <div class="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
            <img [src]="slide.image" [alt]="slide.title" class="w-full h-full object-cover" loading="eager">
            <div class="absolute inset-0 flex items-center">
              <div class="page-container w-full">
                <div class="max-w-2xl">
                  <p class="text-primary-light font-medium text-sm uppercase tracking-widest mb-2 animate-fadeIn">{{slide.subtitle}}</p>
                  <h1 class="text-4xl md:text-6xl font-bold text-white leading-tight mb-4 animate-slideUp">{{slide.title}}</h1>
                  <p class="text-lg text-gray-200 mb-8 animate-slideUp">{{slide.description}}</p>
                  <div class="flex gap-3 animate-slideUp">
                    <a [routerLink]="slide.link" class="px-8 py-3.5 rounded-xl bg-white text-gray-900 font-semibold hover:bg-gray-100 transition-all shadow-xl">{{slide.cta}}</a>
                    <a routerLink="/shop" class="px-8 py-3.5 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all">View All</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
      <!-- Slider Controls -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        @for (slide of slides; track slide.id; let i = $index) {
          <button (click)="currentSlide = i" class="w-2.5 h-2.5 rounded-full transition-all duration-300" [ngClass]="currentSlide === i ? 'bg-white w-8' : 'bg-white/40 hover:bg-white/60'"></button>
        }
      </div>
      <button (click)="prevSlide()" class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white hover:bg-white/20 transition-all"><span class="material-icons">chevron_left</span></button>
      <button (click)="nextSlide()" class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white hover:bg-white/20 transition-all"><span class="material-icons">chevron_right</span></button>
    </section>

    <!-- Flash Sale -->
    @if (flashSales().length > 0) {
      <section class="section-padding">
        <div class="page-container">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <h2 class="section-title">Flash Sale</h2>
                <span class="px-3 py-1 rounded-full bg-error/10 text-error text-xs font-semibold animate-pulse">LIVE</span>
              </div>
              <p class="section-subtitle">Limited time offers. Grab them before they're gone!</p>
            </div>
            <div class="flex items-center gap-3">
              <div class="flex items-center gap-1">
                @for (unit of ['H','M','S']; track unit; let i = $index) {
                  <div class="flex flex-col items-center">
                    <div class="px-3 py-1.5 rounded-lg bg-gray-900 text-white font-mono text-lg font-bold">{{i === 0 ? hours : i === 1 ? minutes : seconds}}</div>
                    <span class="text-xs text-gray-500 mt-0.5">{{unit}}</span>
                  </div>
                  @if (i < 2) { <span class="text-xl font-bold text-gray-300 mx-1 mt-[-1.5rem]">:</span> }
                }
              </div>
            </div>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            @for (product of flashSales(); track product.id) {
              <app-product-card [product]="product" />
            }
          </div>
        </div>
      </section>
    }

    <!-- Featured Products -->
    <section class="section-padding bg-gray-50">
      <div class="page-container">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="section-title">Featured Products</h2>
            <p class="section-subtitle">Handpicked favorites just for you</p>
          </div>
          <a routerLink="/shop" class="btn-ghost text-sm hidden sm:inline-flex">View All <span class="material-icons text-lg ml-1">arrow_forward</span></a>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          @for (product of featuredProducts(); track product.id) {
            <app-product-card [product]="product" />
          }
        </div>
      </div>
    </section>

    <!-- Banner -->
    <section class="section-padding">
      <div class="page-container">
        <div class="relative rounded-3xl overflow-hidden bg-gradient-to-r from-accent to-primary">
          <div class="absolute inset-0 opacity-10">
            <div class="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
            <div class="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
          </div>
          <div class="relative px-8 py-12 md:px-16 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div class="text-center md:text-left">
              <p class="text-accent-light font-medium text-sm uppercase tracking-widest mb-2">Limited Offer</p>
              <h3 class="text-3xl md:text-4xl font-bold text-white mb-2">Up to 40% Off</h3>
              <p class="text-white/80 text-lg">On selected smartphones and accessories. Don't miss out!</p>
            </div>
            <a routerLink="/deals" class="px-8 py-3.5 rounded-xl bg-white text-gray-900 font-semibold hover:bg-gray-100 transition-all whitespace-nowrap">Shop Deals</a>
          </div>
        </div>
      </div>
    </section>

    <!-- New Arrivals -->
    @if (newArrivals().length > 0) {
      <section class="section-padding bg-gray-50">
        <div class="page-container">
          <div class="flex items-center justify-between mb-8">
            <div>
              <h2 class="section-title">New Arrivals</h2>
              <p class="section-subtitle">The latest and greatest in tech</p>
            </div>
            <a routerLink="/shop" [queryParams]="{sort: 'newest'}" class="btn-ghost text-sm hidden sm:inline-flex">View All <span class="material-icons text-lg ml-1">arrow_forward</span></a>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            @for (product of newArrivals(); track product.id) {
              <app-product-card [product]="product" />
            }
          </div>
        </div>
      </section>
    }

    <!-- Brands -->
    <section class="section-padding">
      <div class="page-container">
        <div class="text-center mb-12">
          <h2 class="section-title">Popular Brands</h2>
          <p class="section-subtitle">Shop from the world's leading brands</p>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          @for (brand of brands; track brand.id) {
            <a [routerLink]="['/shop']" [queryParams]="{brand: brand.slug}" class="group flex flex-col items-center gap-2 transition-all hover:-translate-y-1">
              <div class="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center group-hover:shadow-lg group-hover:border-gray-200 transition-all">
                <div class="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                  <span class="text-white font-bold text-sm">{{brand.name.substring(0,2)}}</span>
                </div>
              </div>
              <span class="text-sm font-medium text-gray-600 group-hover:text-gray-900">{{brand.name}}</span>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- Best Sellers -->
    @if (bestSellers().length > 0) {
      <section class="section-padding bg-gray-50">
        <div class="page-container">
          <div class="flex items-center justify-between mb-8">
            <div>
              <h2 class="section-title">Best Sellers</h2>
              <p class="section-subtitle">Most popular products this month</p>
            </div>
            <a routerLink="/shop" [queryParams]="{sort: 'popular'}" class="btn-ghost text-sm hidden sm:inline-flex">View All <span class="material-icons text-lg ml-1">arrow_forward</span></a>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            @for (product of bestSellers(); track product.id) {
              <app-product-card [product]="product" />
            }
          </div>
        </div>
      </section>
    }

    <!-- Testimonials -->
    <section class="section-padding">
      <div class="page-container">
        <div class="text-center mb-12">
          <h2 class="section-title">What Our Customers Say</h2>
          <p class="section-subtitle">Join thousands of happy customers</p>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          @for (testimonial of testimonials; track testimonial.id) {
            <div class="card p-6">
              <div class="flex items-center gap-1 mb-4">
                @for (star of [1,2,3,4,5]; track star) {
                  <span class="material-icons text-sm" [ngClass]="star <= testimonial.rating ? 'text-warning' : 'text-gray-200'">star</span>
                }
              </div>
              <p class="text-sm text-gray-600 mb-6 leading-relaxed">{{testimonial.content}}</p>
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white text-sm font-semibold">{{testimonial.name[0]}}</div>
                <div>
                  <p class="text-sm font-semibold text-gray-900">{{testimonial.name}}</p>
                  <p class="text-xs text-gray-500">{{testimonial.role}}</p>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="section-padding bg-gray-900">
      <div class="page-container">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-2">Stay in the Loop</h2>
          <p class="text-gray-400 mb-8">Subscribe to get exclusive deals, early access, and the latest tech news.</p>
          <div class="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" class="flex-1 px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-all">
            <button class="px-6 py-3 rounded-xl gradient-bg text-white font-semibold hover:opacity-90 transition-all">Subscribe</button>
          </div>
          <p class="text-xs text-gray-500 mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
    .animate-fadeIn { animation: fadeIn 0.8s ease-out; }
    .animate-slideUp { animation: slideUp 0.8s ease-out; }
    :host { display: contents; }
  `]
})
export default class HomeComponent implements OnInit, OnDestroy {
  private productService = inject(ProductService);

  featuredProducts = signal<Product[]>([]);
  newArrivals = signal<Product[]>([]);
  bestSellers = signal<Product[]>([]);
  flashSales = signal<Product[]>([]);
  categories = CATEGORIES;
  brands = BRANDS;
  currentSlide = 0;
  hours = 23; minutes = 59; seconds = 59;
  private slideInterval: any;
  private countdownInterval: any;

  testimonials: Testimonial[] = [
    { id: '1', name: 'Sarah Johnson', avatar: '', role: 'Verified Buyer', content: 'Absolutely love my new iPhone 16! The delivery was incredibly fast and the phone was factory sealed. Will definitely buy again.', rating: 5 },
    { id: '2', name: 'Michael Chen', avatar: '', role: 'Tech Enthusiast', content: 'Best prices I could find anywhere. The Galaxy S25 Ultra arrived in perfect condition. Their customer service is top-notch!', rating: 5 },
    { id: '3', name: 'Emily Rodriguez', avatar: '', role: 'Verified Buyer', content: 'Great selection of accessories. I bought the Pixel 10 Pro and a case bundle. Everything is authentic and works perfectly.', rating: 5 },
  ];

  slides: HeroSlide[] = [
    { id: '1', title: 'iPhone 17 Pro Max', 
      subtitle: 'Apple', 
      description: 'The ultimate iPhone. A19 Pro chip, 48MP camera system, and titanium design.', 
      image: '/images/banners/Iphone-banner.png', 
      cta: 'Shop Now', link: '/product/iphone-17-pro-max', 
      bg: 'bg-gradient-to-r from-gray-900 to-gray-800' },
    { id: '2', title: 'Galaxy S26 Ultra', 
      subtitle: 'Samsung', 
      description: 'Galaxy AI is here. The most intelligent Galaxy experience with the S Pen.', 
      image: '/images/banners/samsung-banner.png', cta: 'Explore', link: '/product/galaxy-s26-ultra', 
      bg: 'bg-gradient-to-r from-purple-900 to-purple-800' },
    { id: '3', title: 'Pixel 10 Pro', 
      subtitle: 'Google', 
      description: 'The Google AI phone. Advanced camera, powerful Tensor chip, and 7 years of updates.', 
      image: '/images/banners/pixcel-banner.png', 
      cta: 'Discover', link: '/product/google-pixel-10-pro', 
      bg: 'bg-gradient-to-r from-blue-900 to-blue-800' },
  ];

  ngOnInit(): void {
    this.productService.getFeaturedProducts().subscribe(products => this.featuredProducts.set(products));
    this.productService.getNewArrivals().subscribe(products => this.newArrivals.set(products));
    this.productService.getBestSellers().subscribe(products => this.bestSellers.set(products));
    this.productService.getFlashSales().subscribe(products => this.flashSales.set(products));
    this.slideInterval = setInterval(() => this.nextSlide(), 5000);
    this.startCountdown();
  }

  ngOnDestroy(): void {
    if (this.slideInterval) clearInterval(this.slideInterval);
    if (this.countdownInterval) clearInterval(this.countdownInterval);
  }

  nextSlide(): void { this.currentSlide = (this.currentSlide + 1) % this.slides.length; }
  prevSlide(): void { this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length; }

  private startCountdown(): void {
    const end = new Date();
    end.setHours(end.getHours() + 24);
    this.countdownInterval = setInterval(() => {
      const diff = end.getTime() - Date.now();
      if (diff <= 0) return;
      this.hours = Math.floor(diff / 3600000);
      this.minutes = Math.floor((diff % 3600000) / 60000);
      this.seconds = Math.floor((diff % 60000) / 1000);
    }, 1000);
  }
}
