import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div>
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-gray-900">{{ lang.t('auth.welcome_back') }}</h1>
        <p class="text-gray-500 mt-1">{{ lang.t('auth.login_sub') }}</p>
      </div>

      <form #loginForm="ngForm" (ngSubmit)="onSubmit(loginForm)" class="space-y-5">
        @if (error()) {
          <div class="p-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm flex items-center gap-2">
            <span class="material-icons text-lg">error_outline</span>
            {{ error() }}
          </div>
        }

        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-1.5">{{ lang.t('auth.email_label') }}</label>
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
          <label for="password" class="block text-sm font-medium text-gray-700 mb-1.5">{{ lang.t('auth.password_label') }}</label>
          <div class="relative">
            <input
              #password="ngModel"
              [(ngModel)]="model.password"
              id="password"
              [type]="showPassword() ? 'text' : 'password'"
              name="password"
              required
              minlength="6"
              placeholder="••••••••"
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
            <span class="text-sm text-gray-600">{{ lang.t('auth.remember_me') }}</span>
          </label>
          <a routerLink="/auth/forgot-password" class="text-sm text-primary hover:text-primary-dark font-medium">{{ lang.t('auth.forgot_password') }}</a>
        </div>

        <button type="submit" [disabled]="loginForm.invalid || loading()" class="btn-primary w-full flex items-center justify-center gap-2">
          @if (loading()) {
            <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
          }
          {{ loading() ? 'Signing in...' : lang.t('auth.sign_in_button') }}
        </button>
      </form>

      <div class="relative my-6">
        <div class="absolute inset-0 flex items-center">
          <div class="w-full border-t border-gray-200"></div>
        </div>
        <div class="relative flex justify-center text-sm">
          <span class="bg-white px-4 text-gray-500">{{ lang.t('auth.or_email') }}</span>
        </div>
      </div>

      <button type="button" (click)="onGoogleSignIn()" [disabled]="googleLoading()" class="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50">
        @if (googleLoading()) {
          <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
        } @else {
          <svg class="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          {{ lang.t('auth.google_sign_in') }}
        }
      </button>

      <p class="text-center text-sm text-gray-500 mt-6">
        {{ lang.t('auth.no_account') }}
        <a routerLink="/auth/register" class="text-primary hover:text-primary-dark font-semibold">{{ lang.t('auth.create_one') }}</a>
      </p>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export default class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  lang = inject(LanguageService);

  protected model = { email: '', password: '', rememberMe: false };
  protected showPassword = signal(false);
  protected loading = signal(false);
  protected googleLoading = signal(false);
  protected error = signal('');

  onSubmit(form: NgForm): void {
    if (form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    this.auth.login(this.model.email, this.model.password).subscribe({
      next: (user) => {
        this.auth.setUser(user);
        this.router.navigateByUrl('/account');
      },
      error: () => {
        this.error.set('Invalid email or password. Please try again.');
        this.loading.set(false);
      },
      complete: () => this.loading.set(false),
    });
  }

  protected async onGoogleSignIn(): Promise<void> {
    this.googleLoading.set(true);
    this.error.set('');
    try {
      const user = await this.auth.googleLogin();
      this.auth.setUser(user);
      this.router.navigateByUrl('/account');
    } catch {
      this.error.set('Google sign-in failed. Please try again.');
    } finally {
      this.googleLoading.set(false);
    }
  }
}
