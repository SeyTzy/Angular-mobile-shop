import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AppStore {
  loading = signal(false);
  searchOpen = signal(false);
  cartDrawerOpen = signal(false);
  mobileMenuOpen = signal(false);

  setLoading(val: boolean): void { this.loading.set(val); }
  toggleSearch(): void { this.searchOpen.update(v => !v); }
  toggleCartDrawer(): void { this.cartDrawerOpen.update(v => !v); }
  toggleMobileMenu(): void { this.mobileMenuOpen.update(v => !v); }
}
