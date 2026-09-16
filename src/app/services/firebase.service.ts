import { Injectable, NgZone, inject } from '@angular/core';
import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAnalytics, Analytics } from 'firebase/analytics';
import {
  getAuth,
  Auth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  updateProfile as updateFirebaseUserProfile,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from 'firebase/storage';
import { environment } from '../../environments/environment';
import { User } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  private app: FirebaseApp;
  private auth: Auth;
  private analytics: Analytics;
  private storage: ReturnType<typeof getStorage>;
  private ngZone = inject(NgZone);

  constructor() {
    this.app = initializeApp(environment.firebase);
    this.auth = getAuth(this.app);
    this.analytics = getAnalytics(this.app);
    this.storage = getStorage(this.app);
  }

  private mapFirebaseUser(firebaseUser: FirebaseUser): User {
    return {
      id: firebaseUser.uid,
      email: firebaseUser.email ?? '',
      firstName: firebaseUser.displayName?.split(' ')[0] ?? '',
      lastName: firebaseUser.displayName?.split(' ').slice(1).join(' ') ?? '',
      avatar: firebaseUser.photoURL ?? undefined,
      role: 'customer',
      addresses: [],
      paymentMethods: [],
      wishlist: [],
      createdAt: new Date(firebaseUser.metadata.creationTime ?? Date.now()),
    };
  }

  signInWithGoogle(): Promise<User> {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(this.auth, provider).then((result) =>
      this.ngZone.run(() => this.mapFirebaseUser(result.user)),
    );
  }

  signOut(): Promise<void> {
    return signOut(this.auth);
  }

  uploadAvatar(userId: string, file: File): Promise<string> {
    const storageRef = ref(this.storage, `avatars/${userId}/${Date.now()}_${file.name}`);
    const task = uploadBytesResumable(storageRef, file);

    return new Promise((resolve, reject) => {
      task.on(
        'state_changed',
        () => {},
        reject,
        () => {
          getDownloadURL(task.snapshot.ref).then((url) =>
            this.ngZone.run(() => resolve(url)),
          );
        },
      );
    });
  }

  async updateUserProfile(profile: { displayName?: string; photoURL?: string }): Promise<void> {
    if (this.auth.currentUser) {
      await updateFirebaseUserProfile(this.auth.currentUser, {
        ...(profile.displayName !== undefined ? { displayName: profile.displayName } : {}),
        ...(profile.photoURL !== undefined ? { photoURL: profile.photoURL } : {}),
      });
    }
  }
}
