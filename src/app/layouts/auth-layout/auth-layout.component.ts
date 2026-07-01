import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="min-h-screen flex flex-col lg:flex-row">
      <!-- Left - Brand -->
      <div class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-accent to-primary items-center justify-center p-12 relative overflow-hidden">
        <div class="absolute inset-0 opacity-10">
          <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div class="relative text-center">
          <a routerLink="/" class="inline-flex items-center gap-3 mb-8">
            <div class="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <span class="material-icons text-white text-2xl">smartphone</span>
            </div>
          </a>
          <h2 class="text-4xl font-bold text-white mb-4">Welcome to Phonix Mobile</h2>
          <p class="text-lg text-white/80 max-w-md">Discover the latest smartphones, tablets, and accessories at the best prices.</p>
        </div>
      </div>
      <!-- Right - Auth Content -->
      <div class="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div class="w-full max-w-md">
          <router-outlet />
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export class AuthLayoutComponent {}
