import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, FormsModule, NgClass],
  template: `
    <footer class="bg-slate-950 text-slate-300 relative overflow-hidden border-t border-slate-900">
      <div class="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" aria-hidden="true"></div>
      <div class="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" aria-hidden="true"></div>

      <button
        (click)="scrollToTop()"
        class="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 z-10 border border-white/20"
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
              <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center p-1.5 shadow-md shadow-blue-500/20">
                <img src="icons/shop-logo.png" alt="PhoneHub" class="w-full h-full object-contain">
              </div>
              <span class="text-xl font-black text-white tracking-tight">Phone<span class="text-blue-400">Hub</span></span>
            </a>
            <p class="text-sm text-slate-400 leading-relaxed mb-6">
              {{ lang.t('footer.about_text') }}
            </p>
            <div class="flex gap-2.5">
              <a href="#" class="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-500 hover:scale-110 transition-all duration-300 text-slate-400" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" class="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-500 hover:scale-110 transition-all duration-300 text-slate-400" aria-label="X">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" class="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-500 hover:scale-110 transition-all duration-300 text-slate-400" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Shop Links -->
          <div>
            <h4 class="text-xs font-bold text-white uppercase tracking-widest mb-5">{{ lang.t('footer.quick_links') }}</h4>
            <ul class="space-y-3">
              <li><a routerLink="/shop" [queryParams]="{category: 'smartphones'}" class="text-sm text-slate-400 hover:text-blue-400 transition-colors">Smartphones</a></li>
              <li><a routerLink="/shop" [queryParams]="{category: 'tablets'}" class="text-sm text-slate-400 hover:text-blue-400 transition-colors">Tablets & iPads</a></li>
              <li><a routerLink="/shop" [queryParams]="{category: 'smartwatches'}" class="text-sm text-slate-400 hover:text-blue-400 transition-colors">Smartwatches</a></li>
              <li><a routerLink="/shop" [queryParams]="{category: 'earbuds'}" class="text-sm text-slate-400 hover:text-blue-400 transition-colors">Earbuds & Audio</a></li>
              <li><a routerLink="/shop" [queryParams]="{isFlashSale: true}" class="text-sm text-rose-400 hover:text-rose-300 font-semibold transition-colors">⚡ Flash Deals</a></li>
            </ul>
          </div>

          <!-- Customer Care -->
          <div>
            <h4 class="text-xs font-bold text-white uppercase tracking-widest mb-5">{{ lang.t('footer.customer_care') }}</h4>
            <ul class="space-y-3">
              <li><a routerLink="/contact" class="text-sm text-slate-400 hover:text-blue-400 transition-colors">{{ lang.t('footer.contact_us') }}</a></li>
              <li><a routerLink="/faq" class="text-sm text-slate-400 hover:text-blue-400 transition-colors">{{ lang.t('footer.help_center') }}</a></li>
              <li><a routerLink="/account" class="text-sm text-slate-400 hover:text-blue-400 transition-colors">{{ lang.t('footer.track_order') }}</a></li>
              <li><a routerLink="/about" class="text-sm text-slate-400 hover:text-blue-400 transition-colors">{{ lang.t('footer.warranty_policy') }}</a></li>
            </ul>
          </div>

          <!-- Direct Contact -->
          <div>
            <h4 class="text-xs font-bold text-white uppercase tracking-widest mb-5">{{ lang.t('trust.support_title') }}</h4>
            <ul class="space-y-3.5">
              <li class="flex items-center gap-3 text-sm text-slate-400">
                <span class="material-icons text-blue-400 text-lg">email</span>
                <span>thoeurnseyhat&#64;gmail.com</span>
              </li>
              <li class="flex items-center gap-3 text-sm text-slate-400">
                <span class="material-icons text-blue-400 text-lg">phone</span>
                <span>+855 99 649 877</span>
              </li>
              <li class="flex items-center gap-3 text-sm text-slate-400">
                <span class="material-icons text-blue-400 text-lg">schedule</span>
                <span>Mon - Sun: 8:00 AM - 10:00 PM</span>
              </li>
              <li class="pt-2">
                <a routerLink="/contact" class="w-full py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-bold hover:bg-blue-600 hover:border-blue-500 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2">
                  <span class="material-icons text-sm">support_agent</span>
                  <span>{{ lang.t('nav.contact') }}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Bottom bar -->
        <div class="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 PhoneHub Inc. {{ lang.t('footer.rights') }}</p>

          <div class="flex items-center gap-3">
            <!-- Footer Language Selector -->
            <div class="flex items-center p-0.5 bg-slate-900 rounded-xl border border-slate-800 text-xs font-bold">
              <button (click)="lang.setLanguage('en')"
                      [ngClass]="lang.currentLang() === 'en' ? 'bg-slate-800 text-white shadow-xs font-black' : 'text-slate-400 hover:text-white'"
                      class="px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 text-[11px]">
                <span>🇺🇸</span>
                <span>English</span>
              </button>
              <button (click)="lang.setLanguage('kh')"
                      [ngClass]="lang.currentLang() === 'kh' ? 'bg-slate-800 text-white shadow-xs font-black' : 'text-slate-400 hover:text-white'"
                      class="px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 text-[11px]">
                <span>🇰🇭</span>
                <span>ភាសាខ្មែរ</span>
              </button>
            </div>

            <div class="hidden sm:flex items-center gap-1.5 border-l border-slate-800 pl-3">
              <span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-semibold text-slate-400">Apple Pay</span>
              <span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-semibold text-slate-400">Google Pay</span>
              <span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-semibold text-slate-400">Visa / MC</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`:host { display: contents; }`]
})
export class FooterComponent {
  lang = inject(LanguageService);

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
