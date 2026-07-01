import { Injectable, signal } from '@angular/core';
import { Notification } from '../models/product.model';
import { MOCK_NOTIFICATIONS } from '../shared/constants/mock-data';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notifications = signal<Notification[]>(MOCK_NOTIFICATIONS);
  allNotifications = this.notifications.asReadonly();
  unreadCount = signal(MOCK_NOTIFICATIONS.filter(n => !n.read).length);

  markAsRead(id: string): void {
    this.notifications.set(this.notifications().map(n => n.id === id ? { ...n, read: true } : n));
    this.updateUnreadCount();
  }

  markAllAsRead(): void {
    this.notifications.set(this.notifications().map(n => ({ ...n, read: true })));
    this.unreadCount.set(0);
  }

  private updateUnreadCount(): void {
    this.unreadCount.set(this.notifications().filter(n => !n.read).length);
  }
}
