import { Injectable, signal } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Order, OrderStatus } from '../models/product.model';
import { MOCK_ORDERS } from '../shared/constants/mock-data';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private orders = signal<Order[]>(MOCK_ORDERS);

  getOrders(): Observable<Order[]> {
    return of(this.orders()).pipe(delay(300));
  }

  getOrder(id: string): Observable<Order | undefined> {
    return of(this.orders().find(o => o.id === id)).pipe(delay(200));
  }

  createOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Observable<Order> {
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.orders.set([newOrder, ...this.orders()]);
    return of(newOrder).pipe(delay(500));
  }

  updateStatus(id: string, status: OrderStatus): Observable<Order> {
    const orders = this.orders().map(o => o.id === id ? { ...o, status, updatedAt: new Date() } : o);
    this.orders.set(orders);
    const updated = orders.find(o => o.id === id)!;
    return of(updated).pipe(delay(200));
  }

  trackOrder(trackingNumber: string): Observable<Order | undefined> {
    return of(this.orders().find(o => o.trackingNumber === trackingNumber)).pipe(delay(200));
  }
}
