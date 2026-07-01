import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div>
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-gray-900">Create an account</h1>
        <p class="text-gray-500 mt-1">Join us and start shopping</p>
      </div>

      <form #registerForm="ngForm" (ngSubmit)="onSubmit(registerForm)" class="space-y-5">
        @if (error()) {
          <div class="p-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm flex items-center gap-2">
            <span class="material-icons text-lg">error_outline</span>
            {{ error() }}
          </div>
        }

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label for="firstName" class="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
            <input
              #firstName="ngModel"
              [(ngModel)]="model.firstName"
              id="firstName"
              type="text"
              name="firstName"
              required
              placeholder="John"
              class="input-field"
              [class.input-error]="firstName.invalid && firstName.touched"
            >
            @if (firstName.invalid && firstName.touched) {
              <p class="text-error text-xs mt-1">Required</p>
            }
          </div>
          <div>
            <label for="lastName" class="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
            <input
              #lastName="ngModel"
              [(ngModel)]="model.lastName"
              id="lastName"
              type="text"
              name="lastName"
              required
              placeholder="Doe"
              class="input-field"
              [class.input-error]="lastName.invalid && lastName.touched"
            >
            @if (lastName.invalid && lastName.touched) {
              <p class="text-error text-xs mt-1">Required</p>
            }
          </div>
        </div>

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
              placeholder="Create a password"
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

        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
          <div class="relative">
            <input
              #confirmPassword="ngModel"
              [(ngModel)]="model.confirmPassword"
              id="confirmPassword"
              [type]="showConfirmPassword() ? 'text' : 'password'"
              name="confirmPassword"
              required
              placeholder="Repeat your password"
              class="input-field pr-10"
              [class.input-error]="(confirmPassword.invalid && confirmPassword.touched) || (confirmPassword.touched && model.password !== model.confirmPassword)"
            >
            <button type="button" (click)="showConfirmPassword.set(!showConfirmPassword())" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <span class="material-icons text-lg">{{ showConfirmPassword() ? 'visibility_off' : 'visibility' }}</span>
            </button>
          </div>
          @if (confirmPassword.touched && model.password !== model.confirmPassword) {
            <p class="text-error text-xs mt-1">Passwords do not match</p>
          } @else if (confirmPassword.invalid && confirmPassword.touched) {
            <p class="text-error text-xs mt-1">Please confirm your password</p>
          }
        </div>

        <button type="submit" [disabled]="registerForm.invalid || loading() || model.password !== model.confirmPassword" class="btn-primary w-full flex items-center justify-center gap-2">
          @if (loading()) {
            <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
          }
          {{ loading() ? 'Creating account...' : 'Create Account' }}
        </button>
      </form>

      <p class="text-center text-sm text-gray-500 mt-6">
        Already have an account?
        <a routerLink="/auth/login" class="text-primary hover:text-primary-dark font-semibold">Sign in</a>
      </p>
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export default class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  protected model = { firstName: '', lastName: '', email: '', password: '', confirmPassword: '' };
  protected showPassword = signal(false);
  protected showConfirmPassword = signal(false);
  protected loading = signal(false);
  protected error = signal('');

  onSubmit(form: NgForm): void {
    if (form.invalid || this.model.password !== this.model.confirmPassword) return;
    this.loading.set(true);
    this.error.set('');
    this.auth.register({
      email: this.model.email,
      password: this.model.password,
      firstName: this.model.firstName,
      lastName: this.model.lastName,
    }).subscribe({
      next: (user) => {
        this.auth.setUser(user);
        this.router.navigateByUrl('/');
      },
      error: () => {
        this.error.set('Registration failed. Please try again.');
        this.loading.set(false);
      },
      complete: () => this.loading.set(false),
    });
  }
}
