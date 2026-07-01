import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div>
      <div class="text-center mb-8">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
          <span class="material-icons text-3xl text-primary">lock_reset</span>
        </div>
        <h1 class="text-2xl font-bold text-gray-900">Forgot password?</h1>
        <p class="text-gray-500 mt-1">No worries, we'll send you reset instructions.</p>
      </div>

      @if (sent()) {
        <div class="p-6 rounded-xl bg-success/10 border border-success/20 text-center">
          <div class="w-14 h-14 mx-auto rounded-full bg-success/20 flex items-center justify-center mb-3">
            <span class="material-icons text-2xl text-success">check_circle</span>
          </div>
          <h2 class="text-lg font-semibold text-gray-900 mb-1">Check your email</h2>
          <p class="text-sm text-gray-500 mb-4">We've sent password reset instructions to <strong class="text-gray-700">{{ email() }}</strong></p>
          <button (click)="sent.set(false)" class="text-sm text-primary hover:text-primary-dark font-medium">Send again</button>
        </div>
      } @else {
        <form #forgotForm="ngForm" (ngSubmit)="onSubmit(forgotForm)" class="space-y-5">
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

          <button type="submit" [disabled]="forgotForm.invalid || loading()" class="btn-primary w-full flex items-center justify-center gap-2">
            @if (loading()) {
              <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
            }
            {{ loading() ? 'Sending...' : 'Reset Password' }}
          </button>
        </form>

        <p class="text-center text-sm text-gray-500 mt-6">
          Remember your password?
          <a routerLink="/auth/login" class="text-primary hover:text-primary-dark font-semibold">Back to sign in</a>
        </p>
      }
    </div>
  `,
  styles: [`:host { display: contents; }`]
})
export default class ForgotPasswordComponent {
  protected model = { email: '' };
  protected loading = signal(false);
  protected sent = signal(false);
  protected error = signal('');

  protected email = signal('');

  onSubmit(form: NgForm): void {
    if (form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    this.email.set(this.model.email);
    setTimeout(() => {
      this.sent.set(true);
      this.loading.set(false);
    }, 1000);
  }
}
