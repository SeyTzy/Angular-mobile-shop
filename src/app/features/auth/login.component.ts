import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div>
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-gray-900">Welcome back</h1>
        <p class="text-gray-500 mt-1">Sign in to your account</p>
      </div>

      <form #loginForm="ngForm" (ngSubmit)="onSubmit(loginForm)" class="space-y-5">
        @if (error()) {
          <div class="p-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm flex items-center gap-2">
            <span class="material-icons text-lg">error_outline</span>
            {{ error() }}
          </div>
        }

        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
          <input
            #email="ngModel"
            [(ngModel)]="model.email"
            id="email"
            type="email"
            name="email"
            required
            email
            placeholder="you@example.com"
            class="input-field"
            [class.input-error]="email.invalid && email.touched"
          >
          @if (email.invalid && email.touched) {
            <p class="text-error text-xs mt-1">Please enter a valid email</p>
          }
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
          <div class="relative">
            <input
              #password="ngModel"
              [(ngModel)]="model.password"
              id="password"
              [type]="showPassword() ? 'text' : 'password'"
              name="password"
              required
              minlength="6"
              placeholder="Enter your password"
              class="input-field pr-10"
              [class.input-error]="password.invalid && password.touched"
            >
            <button type="button" (click)="showPassword.set(!showPassword())" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <span class="material-icons text-lg">{{ showPassword() ? 'visibility_off' : 'visibility' }}</span>
            </button>
          </div>
          @if (password.invalid && password.touched) {
            <p class="text-error text-xs mt-1">Password must be at least 6 characters</p>
          }
        </div>

        <div class="flex items-center justify-between">
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" [(ngModel)]="model.rememberMe" name="rememberMe" class="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary">
            <span class="text-sm text-gray-600">Remember me</span>
          </label>
          <a routerLink="/auth/forgot-password" class="text-sm text-primary hover:text-primary-dark font-medium">Forgot password?</a>
        </div>

        <button type="submit" [disabled]="loginForm.invalid || loading()" class="btn-primary w-full flex items-center justify-center gap-2">
          @if (loading()) {
            <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
          }
          {{ loading() ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>

      <p class="text-center text-sm text-gray-500 mt-6">
        Don't have an account?
        <a routerLink="/auth/register" class="text-primary hover:text-primary-dark font-semibold">Create one</a>
      </p>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export default class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  protected model = { email: '', password: '', rememberMe: false };
  protected showPassword = signal(false);
  protected loading = signal(false);
  protected error = signal('');

  onSubmit(form: NgForm): void {
    if (form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    this.auth.login(this.model.email, this.model.password).subscribe({
      next: (user) => {
        this.auth.setUser(user);
        this.router.navigateByUrl('/');
      },
      error: () => {
        this.error.set('Invalid email or password. Please try again.');
        this.loading.set(false);
      },
      complete: () => this.loading.set(false),
    });
  }
}
