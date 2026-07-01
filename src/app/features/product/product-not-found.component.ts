import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="section-padding">
      <div class="page-container">
        <div class="max-w-lg mx-auto text-center">
          <div class="w-24 h-24 mx-auto rounded-3xl gradient-bg flex items-center justify-center mb-6">
            <span class="material-icons text-white text-5xl">smartphone</span>
          </div>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error/10 text-error text-xs font-semibold uppercase tracking-wider mb-4">404</span>
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">Product not found</h1>
          <p class="text-lg text-gray-500 mb-8">The product you're looking for doesn't exist or has been removed. It may have been discontinued or the link might be incorrect.</p>
          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <a routerLink="/shop" class="btn-primary">
              <span class="flex items-center gap-2"><span class="material-icons text-lg">arrow_back</span> Browse Products</span>
            </a>
            <a routerLink="/" class="btn-secondary">
              <span class="flex items-center gap-2">Go Home</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`:host { display: contents; }`]
})
export default class ProductNotFoundComponent {}
