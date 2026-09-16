import { Injectable, signal, computed, inject } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { User } from '../models/product.model';
import { FirebaseService } from './firebase.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private firebase = inject(FirebaseService);
  private currentUser = signal<User | null>(null);
  private isAuthenticatedSignal = signal(false);

  user = this.currentUser.asReadonly();
  isAuthenticated = computed(() => this.isAuthenticatedSignal());

  async uploadAvatar(file: File): Promise<string> {
    const current = this.currentUser();
    if (!current) throw new Error('Not authenticated');
    try {
      const url = await this.firebase.uploadAvatar(current.id, file);
      this.updateUser({ avatar: url }).subscribe();
      return url;
    } catch (err) {
      console.warn(
        'Firebase Storage upload failed (likely CORS policy on bucket or permissions). Falling back to local data URL preview.',
        err
      );
      const dataUrl = await this.fileToDataUrl(file);
      this.updateUser({ avatar: dataUrl }).subscribe();
      return dataUrl;
    }
  }

  private fileToDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  updateProfile(data: { firstName?: string; lastName?: string; phone?: string; email?: string; avatar?: string }): Observable<User> {
    const current = this.currentUser();
    const firstName = data.firstName !== undefined ? data.firstName : (current?.firstName ?? '');
    const lastName = data.lastName !== undefined ? data.lastName : (current?.lastName ?? '');
    const displayName = `${firstName} ${lastName}`.trim();
    const photoURL = data.avatar !== undefined ? data.avatar : current?.avatar;

    this.firebase.updateUserProfile({
      displayName: displayName || undefined,
      photoURL: photoURL || undefined,
    }).catch(err => {
      console.warn('Firebase update profile sync warning:', err);
    });

    return this.updateUser(data);
  }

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

  googleLogin(): Promise<User> {
    return this.firebase.signInWithGoogle();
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
    this.firebase.signOut();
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
