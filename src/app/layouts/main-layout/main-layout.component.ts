import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { CartDrawerComponent } from '../../shared/components/cart-drawer/cart-drawer.component';
import { SearchOverlayComponent } from '../../shared/components/search-overlay/search-overlay.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, CartDrawerComponent, SearchOverlayComponent],
  template: `
    <app-navbar />
    <app-cart-drawer />
    <app-search-overlay />
    <main class="min-h-screen pt-16 md:pt-20">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: [`:host { display: contents; }`]
})
export class MainLayoutComponent {}
