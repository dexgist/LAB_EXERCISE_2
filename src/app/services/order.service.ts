import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Order, OrderStatus } from '../models/product.model';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private platformId = inject(PLATFORM_ID);
  private orders: Order[] = this.loadOrders();
  private ordersSubject = new BehaviorSubject<Order[]>(this.orders);

  constructor() {}

  private loadOrders(): Order[] {
    if (!isPlatformBrowser(this.platformId)) return [];
    const stored = localStorage.getItem('orders');
    return stored ? JSON.parse(stored) : [];
  }

  private saveOrders(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem('orders', JSON.stringify(this.orders));
    this.ordersSubject.next([...this.orders]);
  }

  createOrder(order: Order): Order {
    const newOrder: Order = {
      ...order,
      id: this.generateOrderId(),
      status: OrderStatus.PENDING,
      date: new Date()
    };
    this.orders.push(newOrder);
    this.saveOrders();
    return newOrder;
  }

  getOrderById(orderId: string): Order | undefined {
    return this.orders.find(o => o.id === orderId);
  }

  getOrderByEmail(email: string): Order[] {
    return this.orders.filter(o => o.shippingAddress.email === email);
  }

  calculateShipping(method: string): number {
    const methods: { [key: string]: number } = {
      standard: 5.99,
      express: 12.99,
      overnight: 24.99,
      free: 0
    };
    return methods[method] || 5.99;
  }

  calculateTax(subtotal: number): number {
    return parseFloat((subtotal * 0.08).toFixed(2));
  }

  private generateOrderId(): string {
    return 'ORD' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
  }
}
