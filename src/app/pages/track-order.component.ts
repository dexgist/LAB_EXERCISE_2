import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Order } from '../models/product.model';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-track-order',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="track-container">
      <h1>Track Your Order</h1>

      <div class="search-section">
        <p>Enter your order ID or email address to track your shipment</p>
        <div class="search-form">
          <input type="text" placeholder="Order ID" [(ngModel)]="searchOrder.orderId" (keyup.enter)="searchByOrderId()" />
          <span>OR</span>
          <input type="email" placeholder="Email Address" [(ngModel)]="searchOrder.email" (keyup.enter)="searchByEmail()" />
        </div>
        <div class="button-group">
          <button (click)="searchByOrderId()" class="btn btn-primary">Search by Order ID</button>
          <button (click)="searchByEmail()" class="btn btn-primary">Search by Email</button>
        </div>
      </div>

      <div *ngIf="foundOrder; else noResult" class="order-tracking">
        <div class="tracking-header">
          <h2>Order {{ foundOrder.id }}</h2>
          <p class="date">Order placed on {{ foundOrder.date | date: 'MMM dd, yyyy' }}</p>
        </div>

        <div class="tracking-content">
          <div class="timeline">
            <div class="step" [class.active]="isStepActive('PENDING')">
              <div class="step-dot">✓</div>
              <div class="step-label">Order Placed</div>
              <div *ngIf="isStepActive('PENDING')" class="step-time">
                {{ foundOrder.date | date: 'MMM dd, yyyy' }}
              </div>
            </div>
            <div class="step" [class.active]="isStepActive('PROCESSING') || isStepActive('SHIPPED') || isStepActive('DELIVERED')">
              <div class="step-dot">{{ isStepActive('SHIPPED') || isStepActive('DELIVERED') ? '✓' : '' }}</div>
              <div class="step-label">Processing</div>
            </div>
            <div class="step" [class.active]="isStepActive('SHIPPED') || isStepActive('DELIVERED')">
              <div class="step-dot">{{ isStepActive('DELIVERED') ? '✓' : '' }}</div>
              <div class="step-label">Shipped</div>
            </div>
            <div class="step" [class.active]="isStepActive('DELIVERED')">
              <div class="step-dot">{{ isStepActive('DELIVERED') ? '✓' : '' }}</div>
              <div class="step-label">Delivered</div>
              <div *ngIf="isStepActive('DELIVERED')" class="step-time">
                Estimated arrival: {{ foundOrder.estimatedDelivery | date: 'MMM dd, yyyy' }}
              </div>
            </div>
          </div>

          <div class="status-info">
            <p class="current-status">Current Status: <strong>{{ getStatusLabel(foundOrder.status) }}</strong></p>
            <p class="estimated">Estimated Delivery: <strong>{{ foundOrder.estimatedDelivery | date: 'MMM dd, yyyy' }}</strong></p>
          </div>

          <div class="shipping-details">
            <div class="detail-card">
              <h3>Shipping Address</h3>
              <p>{{ foundOrder.shippingAddress.firstName }} {{ foundOrder.shippingAddress.lastName }}</p>
              <p>{{ foundOrder.shippingAddress.street }}</p>
              <p>{{ foundOrder.shippingAddress.city }}, {{ foundOrder.shippingAddress.state }} {{ foundOrder.shippingAddress.zip }}</p>
              <p>{{ foundOrder.shippingAddress.country }}</p>
            </div>

            <div class="detail-card">
              <h3>Order Summary</h3>
              <div class="order-items-mini">
                <div *ngFor="let item of foundOrder.items" class="item">
                  <span>{{ item.product.name }} x{{ item.quantity }}</span>
                  <span>{{ '$' + (item.product.price * item.quantity).toFixed(2) }}</span>
                </div>
              </div>
              <div class="order-total">
                <span>Total:</span>
                <span>{{ '$' + foundOrder.total.toFixed(2) }}</span>
              </div>
            </div>

            <div class="detail-card">
              <h3>Shipping Method</h3>
              <p>{{ getShippingLabel(foundOrder.shippingMethod) }}</p>
              <p class="note">{{ getShippingNote(foundOrder.shippingMethod) }}</p>
            </div>
          </div>

          <div class="actions">
            <button (click)="resetSearch()" class="btn btn-secondary">Track Another Order</button>
            <a routerLink="/products" class="btn btn-secondary">Continue Shopping</a>
          </div>
        </div>
      </div>

      <ng-template #noResult>
        <div *ngIf="searchAttempted" class="no-result">
          <div class="error-icon">❌</div>
          <p>Order not found</p>
          <p class="error-text">{{ errorMessage }}</p>
          <button (click)="resetSearch()" class="btn btn-primary">Try Again</button>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .track-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 1rem;
    }

    .search-section {
      background: #f8f9fa;
      padding: 2rem;
      border-radius: 8px;
      text-align: center;
      margin: 2rem 0;
    }

    .search-section p {
      color: #666;
      margin-bottom: 1.5rem;
    }

    .search-form {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 1rem;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .search-form input {
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }

    .button-group {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      text-decoration: none;
      display: inline-block;
    }

    .btn-primary {
      background: #667eea;
      color: white;
    }

    .btn-secondary {
      background: white;
      color: #667eea;
      border: 2px solid #667eea;
    }

    .order-tracking {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .tracking-header {
      text-align: center;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #eee;
    }

    .tracking-header h2 {
      margin: 0 0 0.5rem 0;
    }

    .date {
      color: #666;
      font-size: 0.95rem;
    }

    .timeline {
      display: flex;
      justify-content: space-between;
      margin: 2rem 0;
      position: relative;
    }

    .timeline::before {
      content: '';
      position: absolute;
      top: 25px;
      left: 50px;
      right: 50px;
      height: 2px;
      background: #ddd;
      z-index: 0;
    }

    .step {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1;
      position: relative;
      z-index: 1;
    }

    .step-dot {
      width: 50px;
      height: 50px;
      border: 3px solid #ddd;
      border-radius: 50%;
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      color: #ddd;
      margin-bottom: 0.5rem;
    }

    .step.active .step-dot {
      border-color: #667eea;
      background: #667eea;
      color: white;
      box-shadow: 0 0 0 4px #f0f0f0;
    }

    .step-label {
      font-size: 0.9rem;
      font-weight: bold;
      text-align: center;
      margin-bottom: 0.5rem;
    }

    .step-time {
      font-size: 0.8rem;
      color: #999;
    }

    .status-info {
      background: #f0f7ff;
      padding: 1rem;
      border-radius: 4px;
      margin: 1.5rem 0;
      text-align: center;
    }

    .current-status {
      margin: 0 0 0.5rem 0;
    }

    .estimated {
      margin: 0;
      color: #666;
    }

    .shipping-details {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
    }

    .detail-card {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
    }

    .detail-card h3 {
      margin: 0 0 1rem 0;
      color: #333;
    }

    .detail-card p {
      margin: 0.5rem 0;
      line-height: 1.6;
    }

    .note {
      color: #999;
      font-size: 0.9rem;
    }

    .order-items-mini {
      margin-bottom: 1rem;
    }

    .item {
      display: flex;
      justify-content: space-between;
      padding: 0.5rem 0;
      border-bottom: 1px solid #eee;
    }

    .order-total {
      display: flex;
      justify-content: space-between;
      padding: 0.5rem 0;
      font-weight: bold;
      padding-top: 1rem;
      border-top: 1px solid #ddd;
    }

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-top: 2rem;
      flex-wrap: wrap;
    }

    .no-result {
      text-align: center;
      padding: 3rem;
      background: #fff3cd;
      border-radius: 8px;
    }

    .error-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .error-text {
      color: #666;
      margin: 0.5rem 0 1.5rem 0;
    }

    @media (max-width: 768px) {
      .search-form {
        grid-template-columns: 1fr;
      }

      .timeline {
        flex-wrap: wrap;
      }

      .timeline::before {
        display: none;
      }

      .step {
        margin-bottom: 1rem;
      }

      .actions {
        flex-direction: column;
      }

      .btn {
        width: 100%;
      }
    }
  `]
})
export class TrackOrderComponent implements OnInit {
  foundOrder: Order | null | undefined = null;
  searchAttempted = false;
  errorMessage = '';

  searchOrder = {
    orderId: '',
    email: ''
  };

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['orderId']) {
        this.searchOrder.orderId = params['orderId'];
        this.searchByOrderId();
      }
    });
  }

  searchByOrderId(): void {
    if (!this.searchOrder.orderId.trim()) {
      this.errorMessage = 'Please enter an order ID';
      return;
    }

    this.foundOrder = this.orderService.getOrderById(this.searchOrder.orderId);
    this.searchAttempted = true;

    if (!this.foundOrder) {
      this.errorMessage = `No order found with ID: ${this.searchOrder.orderId}`;
    }
  }

  searchByEmail(): void {
    if (!this.searchOrder.email.trim()) {
      this.errorMessage = 'Please enter an email address';
      return;
    }

    const orders = this.orderService.getOrderByEmail(this.searchOrder.email);
    this.foundOrder = orders.length > 0 ? orders[0] : null;
    this.searchAttempted = true;

    if (!this.foundOrder) {
      this.errorMessage = `No orders found for email: ${this.searchOrder.email}`;
    }
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      PENDING: 'Order Placed',
      PROCESSING: 'Processing',
      SHIPPED: 'Shipped',
      DELIVERED: 'Delivered',
      CANCELLED: 'Cancelled'
    };
    return labels[status] || status;
  }

  getShippingLabel(method: string | undefined): string {
    const labels: Record<string, string> = {
      standard: 'Standard Shipping (5-7 business days)',
      express: 'Express Shipping (2-3 business days)',
      overnight: 'Overnight Shipping'
    };
      return (method && labels[method]) || method || '';
  }

  getShippingNote(method: string | undefined): string {
    const notes: Record<string, string> = {
      standard: 'Standard delivery within 5-7 business days',
      express: 'Expedited delivery within 2-3 business days',
      overnight: 'Next business day delivery'
    };
      return (method && notes[method]) || '';
  }

  isStepActive(status: string): boolean {
    if (!this.foundOrder) return false;

    const statuses = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED'];
    const currentIndex = statuses.indexOf(this.foundOrder.status);
    const stepIndex = statuses.indexOf(status);

    return stepIndex <= currentIndex;
  }

  resetSearch(): void {
    this.foundOrder = null;
    this.searchAttempted = false;
    this.errorMessage = '';
    this.searchOrder = { orderId: '', email: '' };
  }
}
