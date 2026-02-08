import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Order } from '../models/product.model';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="confirmation-container" *ngIf="order; else loading">
      <div class="success-header">
        <div class="success-icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p>Thank you for your purchase</p>
        <p class="order-id">Order ID: <strong>{{ order.id }}</strong></p>
      </div>

      <div class="confirmation-content">
        <section class="order-details">
          <h2>Order Details</h2>
          <div class="detail-item">
            <span>Order Date:</span>
            <span>{{ order.date | date: 'MMM dd, yyyy, hh:mm a' }}</span>
          </div>
          <div class="detail-item">
            <span>Estimated Delivery:</span>
            <span>{{ order.estimatedDelivery | date: 'MMM dd, yyyy' }}</span>
          </div>
          <div class="detail-item">
            <span>Shipping Method:</span>
            <span>{{ getShippingLabel(order.shippingMethod) }}</span>
          </div>
          <div class="detail-item">
            <span>Payment Method:</span>
            <span>{{ order.paymentMethod | uppercase }}</span>
          </div>
        </section>

        <section class="order-items">
          <h2>Items Ordered</h2>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let item of order.items">
                <td>{{ item.product.name }}</td>
                <td>{{ '$' + item.product.price }}</td>
                <td>{{ item.quantity }}</td>
                <td>{{ '$' + (item.product.price * item.quantity).toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section class="shipping-address">
          <h2>Shipping Address</h2>
          <div class="address">
            <p>{{ order.shippingAddress.firstName }} {{ order.shippingAddress.lastName }}</p>
            <p>{{ order.shippingAddress.street }}</p>
            <p>{{ order.shippingAddress.city }}, {{ order.shippingAddress.state }} {{ order.shippingAddress.zip }}</p>
            <p>{{ order.shippingAddress.country }}</p>
            <p><strong>{{ order.shippingAddress.email }}</strong></p>
          </div>
        </section>

        <section class="order-summary">
          <h2>Order Summary</h2>
          <div class="summary-row">
            <span>Subtotal:</span>
            <span>{{ '$' + order.subtotal.toFixed(2) }}</span>
          </div>
          <div class="summary-row">
            <span>Shipping:</span>
            <span>{{ '$' + order.shipping.toFixed(2) }}</span>
          </div>
          <div class="summary-row">
            <span>Tax:</span>
            <span>{{ '$' + order.tax.toFixed(2) }}</span>
          </div>
          <div class="summary-row total">
            <span>Total Paid:</span>
            <span>{{ '$' + order.total.toFixed(2) }}</span>
          </div>
        </section>

        <section class="tracking">
          <h2>Track Your Order</h2>
          <div class="timeline">
            <div class="step" [class.active]="isStepActive('PENDING')">
              <div class="step-dot"></div>
              <div class="step-label">Order Placed</div>
            </div>
            <div class="step" [class.active]="isStepActive('PROCESSING')">
              <div class="step-dot"></div>
              <div class="step-label">Processing</div>
            </div>
            <div class="step" [class.active]="isStepActive('SHIPPED')">
              <div class="step-dot"></div>
              <div class="step-label">Shipped</div>
            </div>
            <div class="step" [class.active]="isStepActive('DELIVERED')">
              <div class="step-dot"></div>
              <div class="step-label">Delivered</div>
            </div>
          </div>
          <p class="status-text">Current Status: <strong>{{ getStatusLabel(order.status) }}</strong></p>
        </section>
      </div>

      <div class="actions">
        <a routerLink="/products" class="btn btn-primary">Continue Shopping</a>
        <button (click)="printOrder()" class="btn btn-secondary">Print Receipt</button>
        <a [routerLink]="['/track-order']" [queryParams]="{ orderId: order.id }" class="btn btn-secondary">Track Order</a>
      </div>

      <div class="next-steps">
        <h3>What's Next?</h3>
        <ul>
          <li>✓ Confirmation email sent to {{ order.shippingAddress.email }}</li>
          <li>📦 Your order will be processed within 1-2 business days</li>
          <li>🚚 You'll receive tracking information once your order ships</li>
          <li>🔄 Visit "Track Order" page to check status anytime</li>
        </ul>
      </div>
    </div>

    <ng-template #loading><div class="loading">Loading order details...</div></ng-template>
  `,
  styles: [`
    .confirmation-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 1rem;
    }

    .success-header {
      text-align: center;
      padding: 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 8px;
      margin-bottom: 2rem;
    }

    .success-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .success-header h1 {
      margin: 0 0 1rem 0;
      font-size: 2.5rem;
    }

    .order-id {
      font-size: 1.1rem;
      margin-top: 1rem;
    }

    .confirmation-content {
      background: white;
      margin-bottom: 2rem;
    }

    section {
      padding: 1.5rem;
      border-bottom: 1px solid #eee;
    }

    section h2 {
      margin: 0 0 1rem 0;
      font-size: 1.3rem;
    }

    section:last-child {
      border-bottom: none;
    }

    .detail-item, .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 0.5rem 0;
      border-bottom: 1px solid #f0f0f0;
    }

    .summary-row.total {
      font-weight: bold;
      font-size: 1.1rem;
      border-bottom: none;
      padding-top: 1rem;
      margin-top: 1rem;
      border-top: 2px solid #333;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th, td {
      padding: 0.75rem;
      text-align: left;
      border-bottom: 1px solid #eee;
    }

    thead {
      background: #f8f9fa;
    }

    .address {
      line-height: 1.8;
      max-width: 400px;
    }

    .address p {
      margin: 0.5rem 0;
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
      left: 0;
      right: 0;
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
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .step.active .step-dot {
      border-color: #667eea;
      background: #667eea;
      box-shadow: 0 0 0 4px #f0f0f0;
    }

    .step-label {
      font-size: 0.9rem;
      text-align: center;
    }

    .status-text {
      text-align: center;
      color: #666;
    }

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin: 2rem 0;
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

    .next-steps {
      background: #f0f7ff;
      padding: 1.5rem;
      border-radius: 8px;
      margin-top: 2rem;
    }

    .next-steps ul {
      margin: 1rem 0;
      padding-left: 1.5rem;
      line-height: 1.8;
    }

    .loading {
      text-align: center;
      padding: 2rem;
    }

    @media (max-width: 768px) {
      .timeline {
        flex-direction: column;
      }

      .timeline::before {
        display: none;
      }

      .step {
        margin-bottom: 1rem;
      }

      table {
        font-size: 0.9rem;
      }

      .actions {
        flex-direction: column;
      }

      .btn {
        width: 100%;
        text-align: center;
      }
    }
  `]
})
export class OrderConfirmationComponent implements OnInit {
  order: Order | null | undefined = null;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.order = this.orderService.getOrderById(params['id']);
    });
  }

  getShippingLabel(method: string | undefined): string {
    const labels: Record<string, string> = {
      standard: 'Standard (5-7 business days)',
      express: 'Express (2-3 business days)',
      overnight: 'Overnight'
    };
      return (method && labels[method]) || method || '';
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

  isStepActive(status: string): boolean {
    const order = this.order;
    if (!order) return false;
    
    const statuses = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED'];
    const currentIndex = statuses.indexOf(order.status);
    const stepIndex = statuses.indexOf(status);
    
    return stepIndex <= currentIndex;
  }

  printOrder(): void {
    window.print();
  }
}
