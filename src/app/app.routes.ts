import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(c => c.MainLayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./features/home/home.component') },
      { path: 'shop', loadComponent: () => import('./features/shop/shop.component') },
      { path: 'product/:slug', loadComponent: () => import('./features/product/product.component') },
      { path: 'cart', loadComponent: () => import('./features/cart/cart.component') },
      {
        path: 'checkout',
        loadComponent: () => import('./features/checkout/checkout.component'),
        canActivate: [AuthGuard]
      },
      {
        path: 'account',
        loadComponent: () => import('./features/account/account.component'),
        canActivate: [AuthGuard]
      },
      {
        path: 'wishlist',
        loadComponent: () => import('./features/wishlist/wishlist.component'),
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/orders/orders.component'),
        canActivate: [AuthGuard]
      },
      { path: 'about', loadComponent: () => import('./features/about/about.component') },
      { path: 'contact', loadComponent: () => import('./features/contact/contact.component') },
      { path: 'faq', loadComponent: () => import('./features/faq/faq.component') },
      { path: 'deals', redirectTo: 'shop?isFlashSale=true', pathMatch: 'full' },
      { path: 'categories', redirectTo: 'shop', pathMatch: 'full' },
    ]
  },
  {
    path: 'auth',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component').then(c => c.AuthLayoutComponent),
    children: [
      { path: 'login', loadComponent: () => import('./features/auth/login.component') },
      { path: 'register', loadComponent: () => import('./features/auth/register.component') },
      { path: 'forgot-password', loadComponent: () => import('./features/auth/forgot-password.component') },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ]
  },
  {
    path: 'admin',
    loadComponent: () => import('./layouts/admin-layout/admin-layout.component').then(c => c.AdminLayoutComponent),
    canActivate: [AdminGuard],
    children: [
      { path: '', loadComponent: () => import('./features/admin/admin.component') },
      { path: 'products', loadComponent: () => import('./features/admin/admin-products.component') },
    ]
  },
  { path: 'not-found', loadComponent: () => import('./features/product/product-not-found.component') },
  { path: '**', redirectTo: '/not-found' }
];
