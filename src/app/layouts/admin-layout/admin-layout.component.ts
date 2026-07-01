import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-50 flex">
      <!-- Sidebar -->
      <aside class="w-64 bg-white border-r border-gray-200 fixed inset-y-0 left-0 z-30 hidden lg:block">
        <div class="p-6">
          <a routerLink="/" class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <span class="material-icons text-white text-lg">smartphone</span>
            </div>
            <span class="font-bold text-xl">Phone<span class="gradient-text">Hub</span></span>
          </a>
        </div>
        <nav class="px-3 space-y-1">
          @for (item of menuItems; track item.path) {
            <a [routerLink]="item.path" routerLinkActive="bg-primary/10 text-primary font-semibold" class="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 rounded-xl hover:bg-gray-50 transition-all">
              <span class="material-icons text-lg">{{item.icon}}</span>
              {{item.label}}
            </a>
          }
        </nav>
      </aside>

      <!-- Main -->
      <div class="lg:pl-64 flex-1">
        <header class="bg-white border-b border-gray-200 sticky top-0 z-20">
          <div class="flex items-center justify-between px-6 h-16">
            <h1 class="text-lg font-semibold text-gray-900">Admin Dashboard</h1>
            <div class="flex items-center gap-4">
              <a routerLink="/" class="text-sm text-gray-500 hover:text-primary transition-all">View Store</a>
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-xs flex items-center justify-center">
                  {{auth.user()?.firstName?.[0]}}{{auth.user()?.lastName?.[0]}}
                </div>
                <span class="text-sm font-medium text-gray-700">{{auth.user()?.firstName}} {{auth.user()?.lastName}}</span>
              </div>
            </div>
          </div>
        </header>
        <main class="p-6">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export class AdminLayoutComponent {
  auth = inject(AuthService);
  menuItems = [
    { path: '/admin', label: 'Dashboard', icon: 'dashboard' },
    { path: '/admin/products', label: 'Products', icon: 'inventory_2' },
    { path: '/admin/categories', label: 'Categories', icon: 'category' },
    { path: '/admin/brands', label: 'Brands', icon: 'branding_watermark' },
    { path: '/admin/orders', label: 'Orders', icon: 'receipt_long' },
    { path: '/admin/customers', label: 'Customers', icon: 'people' },
    { path: '/admin/coupons', label: 'Coupons', icon: 'discount' },
    { path: '/admin/reviews', label: 'Reviews', icon: 'rate_review' },
  ];
}
