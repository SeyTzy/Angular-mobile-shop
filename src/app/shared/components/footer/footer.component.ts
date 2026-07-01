import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <footer class="bg-gray-950 text-gray-300 relative overflow-hidden">
      <div class="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" aria-hidden="true"></div>
      <div class="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" aria-hidden="true"></div>

      <button
        (click)="scrollToTop()"
        class="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 z-10"
        aria-label="Back to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
      </button>

      <div class="page-container py-16 md:py-20">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          <!-- Brand -->
          <div class="sm:col-span-2 lg:col-span-1">
            <a routerLink="/" class="inline-flex items-center gap-3 mb-5 group">
              <div class="w-24 h-60 flex items-center justify-center">
                <img src="icons/shop-logo.png" alt="logo" class="w-full h-full object-contain">
              </div>
            </a>
            <p class="text-sm text-gray-400 leading-relaxed mb-6">Your premium destination for smartphones, tablets, wearables, and accessories.</p>
            <div class="flex gap-3">
              <a href="#" class="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-purple-600/20 hover:scale-110 transition-all duration-300 group" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400 group-hover:text-purple-400 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" class="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-purple-600/20 hover:scale-110 transition-all duration-300 group" aria-label="X">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400 group-hover:text-purple-400 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" class="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-purple-600/20 hover:scale-110 transition-all duration-300 group" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400 group-hover:text-purple-400 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href="#" class="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-purple-600/20 hover:scale-110 transition-all duration-300 group" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400 group-hover:text-purple-400 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Shop -->
          <div>
            <h4 class="text-sm font-semibold text-black uppercase tracking-widest mb-5">Shop</h4>
            <ul class="space-y-3.5">
              <li><a routerLink="/shop" class="text-sm text-gray-400 hover:text-purple-400 transition-colors">New Arrivals</a></li>
              <li><a routerLink="/shop" [queryParams]="{sort: 'popular'}" class="text-sm text-gray-400 hover:text-purple-400 transition-colors">Best Sellers</a></li>
              <li><a routerLink="/shop" class="text-sm text-gray-400 hover:text-purple-400 transition-colors">All Products</a></li>
              <li><a routerLink="/shop" [queryParams]="{isFlashSale: true}" class="text-sm text-gray-400 hover:text-purple-400 transition-colors">Flash Sale</a></li>
            </ul>
          </div>

          <!-- Help -->
          <div>
            <h4 class="text-sm font-semibold text-black uppercase tracking-widest mb-5">Help</h4>
            <ul class="space-y-3.5">
              <li><a routerLink="/contact" class="text-sm text-gray-400 hover:text-purple-400 transition-colors">Contact Us</a></li>
              <li><a routerLink="/faq" class="text-sm text-gray-400 hover:text-purple-400 transition-colors">FAQ</a></li>
              <li><a href="#" class="text-sm text-gray-400 hover:text-purple-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" class="text-sm text-gray-400 hover:text-purple-400 transition-colors">Returns & Refunds</a></li>
              <li><a href="#" class="text-sm text-gray-400 hover:text-purple-400 transition-colors">Payment Methods</a></li>
            </ul>
          </div>

          <!-- Support -->
          <div>
            <h4 class="text-sm font-semibold text-black uppercase tracking-widest mb-5">Support</h4>
            <ul class="space-y-3.5">
              <li class="flex items-center gap-3 text-sm text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-purple-400 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span>thoeurnseyhat@gmail.com</span>
              </li>
              <li class="flex items-center gap-3 text-sm text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-purple-400 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span>+885 99 649 877</span>
              </li>
              <li>
                <button class="w-full mt-4 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-600/20 active:scale-[0.97] transition-all duration-200 flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                    <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                  </svg>
                  Live Chat
                </button>
              </li>
            </ul>
          </div>
        </div>

        <!-- Newsletter -->
        <div class="mb-12 p-6 rounded-2xl bg-gray-900/60 border border-gray-800">
          <div class="flex flex-col sm:flex-row items-center gap-4">
            <div class="flex-1">
              <h4 class="text-sm font-semibold text-black mb-1">Stay in the loop</h4>
              <p class="text-xs text-gray-400">Get exclusive deals and early access to new arrivals.</p>
            </div>
            <div class="flex gap-3 w-full sm:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                [(ngModel)]="subscribeEmail"
                class="flex-1 sm:w-64 px-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all"
              >
              <button (click)="onSubscribe()" class="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:shadow-lg hover:shadow-black/20 active:scale-[0.97] transition-all duration-200 shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="pt-8 border-t border-gray-800">
          <div class="flex flex-col lg:flex-row items-center justify-between gap-6">
            <p class="text-sm text-gray-500">&copy; 2026 PhoneShop. All rights reserved.</p>

            <div class="flex items-center gap-3">
              <span class="text-xs text-gray-500 mr-1">We accept</span>
              <div class="flex gap-2">
                <div class="px-3 py-1.5 rounded-lg bg-gray-800/80 text-[10px] text-gray-400 font-semibold border border-gray-700/50 hover:border-purple-500/30 hover:text-purple-400 transition-all">Visa</div>
                <div class="px-3 py-1.5 rounded-lg bg-gray-800/80 text-[10px] text-gray-400 font-semibold border border-gray-700/50 hover:border-purple-500/30 hover:text-purple-400 transition-all">MC</div>
                <div class="px-3 py-1.5 rounded-lg bg-gray-800/80 text-[10px] text-gray-400 font-semibold border border-gray-700/50 hover:border-purple-500/30 hover:text-purple-400 transition-all">PayPal</div>
                <div class="px-3 py-1.5 rounded-lg bg-gray-800/80 text-[10px] text-gray-400 font-semibold border border-gray-700/50 hover:border-purple-500/30 hover:text-purple-400 transition-all">Apple Pay</div>
              </div>
            </div>

            <div class="flex items-center gap-6">
              <a href="#" class="text-xs text-gray-500 hover:text-purple-400 transition-colors">Privacy Policy</a>
              <span class="text-gray-700 text-xs">|</span>
              <a href="#" class="text-xs text-gray-500 hover:text-purple-400 transition-colors">Terms of Service</a>
              <span class="text-gray-700 text-xs">|</span>
              <a href="#" class="text-xs text-gray-500 hover:text-purple-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    :host { display: contents; }
  `]
})
export class FooterComponent {
  subscribeEmail: string = '';

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onSubscribe(): void {
    if (this.subscribeEmail.trim()) {
      alert('Subscribe successful');
      this.subscribeEmail = '';
    }
  }
}
