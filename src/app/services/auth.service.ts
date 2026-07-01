import { Injectable, signal, computed } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { User } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<User | null>(null);
  private isAuthenticatedSignal = signal(false);

  user = this.currentUser.asReadonly();
  isAuthenticated = computed(() => this.isAuthenticatedSignal());

  private loadUser(): void {
    const saved = localStorage.getItem('user');
    if (saved) {
      try {
        const user = JSON.parse(saved);
        this.currentUser.set(user);
        this.isAuthenticatedSignal.set(true);
      } catch { this.clearUser(); }
    }
  }

  private saveUser(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
  }

  private clearUser(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }

  login(email: string, password: string): Observable<User> {
    const user: User = {
      id: '1',
      email,
      firstName: 'John',
      lastName: 'Doe',
      role: 'customer',
      addresses: [],
      paymentMethods: [],
      wishlist: [],
      createdAt: new Date(),
    };
    return of(user).pipe(delay(500));
  }

  register(data: { email: string; password: string; firstName: string; lastName: string }): Observable<User> {
    const user: User = {
      id: Date.now().toString(),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: 'customer',
      addresses: [],
      paymentMethods: [],
      wishlist: [],
      createdAt: new Date(),
    };
    return of(user).pipe(delay(500));
  }

  setUser(user: User): void {
    this.currentUser.set(user);
    this.isAuthenticatedSignal.set(true);
    this.saveUser(user);
  }

  logout(): void {
    this.currentUser.set(null);
    this.isAuthenticatedSignal.set(false);
    this.clearUser();
  }

  updateUser(user: Partial<User>): Observable<User> {
    const current = this.currentUser();
    if (!current) return of({} as User);
    const updated = { ...current, ...user };
    this.currentUser.set(updated as User);
    this.saveUser(updated as User);
    return of(updated as User).pipe(delay(200));
  }

  constructor() { this.loadUser(); }
}
