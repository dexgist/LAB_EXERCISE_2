import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartItem, Order, OrderStatus } from '../models/product.model';
import { CartService } from '../services/cart.service';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="checkout-container">
      <h1>Checkout</h1>

      <div class="checkout-content">
        <div class="form-section">
          <!-- Shipping Address -->
          <div class="form-group">
            <h2>Shipping Address</h2>
            <div class="grid-2">
              <input type="text" placeholder="First Name" [(ngModel)]="form.shippingAddress.firstName" required />
              <input type="text" placeholder="Last Name" [(ngModel)]="form.shippingAddress.lastName" required />
            </div>
            <input type="email" placeholder="Email" [(ngModel)]="form.shippingAddress.email" required />
            <input type="text" placeholder="Street Address" [(ngModel)]="form.shippingAddress.street" required />
            <div class="grid-2">
              <input type="text" placeholder="City" [(ngModel)]="form.shippingAddress.city" required />
              <input type="text" placeholder="State/Province" [(ngModel)]="form.shippingAddress.state" required />
            </div>
            <div class="grid-2">
              <input type="text" placeholder="ZIP/Postal Code" [(ngModel)]="form.shippingAddress.zip" required />
              <input type="text" placeholder="Country" [(ngModel)]="form.shippingAddress.country" required />
            </div>
          </div>

          <!-- Shipping Method -->
          <div class="form-group">
            <h2>Shipping Method</h2>
            <label class="option">
              <input type="radio" value="standard" [(ngModel)]="form.shippingMethod" (change)="updateTotal()" />
              <span>Standard Shipping (5-7 business days) - FREE</span>
            </label>
            <label class="option">
              <input type="radio" value="express" [(ngModel)]="form.shippingMethod" (change)="updateTotal()" />
              <span>Express Shipping (2-3 business days) - $20.00</span>
            </label>
            <label class="option">
              <input type="radio" value="overnight" [(ngModel)]="form.shippingMethod" (change)="updateTotal()" />
              <span>Overnight Shipping (Next day) - $50.00</span>
            </label>
          </div>

          <!-- Payment -->
          <div class="form-group">
            <h2>Payment Method</h2>
            <div class="payment-tabs">
              <button [class.active]="form.paymentMethod === 'card'" (click)="form.paymentMethod = 'card'" class="tab">
                💳 Credit Card
              </button>
              <button [class.active]="form.paymentMethod === 'paypal'" (click)="form.paymentMethod = 'paypal'" class="tab">
                🅿️ PayPal
              </button>
            </div>

            <div *ngIf="form.paymentMethod === 'card'" class="payment-form">
              <input type="text" placeholder="Cardholder Name" [(ngModel)]="form.cardName" required />
              <input type="text" placeholder="Card Number" [(ngModel)]="form.cardNumber" maxlength="19" required />
              <div class="grid-2">
                <input type="text" placeholder="MM/YY" [(ngModel)]="form.cardExpiry" maxlength="5" required />
                <input type="text" placeholder="CVV" [(ngModel)]="form.cardCVV" maxlength="4" required />
              </div>
            </div>

            <div *ngIf="form.paymentMethod === 'paypal'" class="payment-form">
              <p>You will be redirected to PayPal to complete your payment securely.</p>
            </div>
          </div>

          <button (click)="placeOrder()" [disabled]="!isFormValid()" class="btn btn-primary btn-large">
            Place Order
          </button>
        </div>

        <!-- Order Summary Sidebar -->
        <aside class="order-summary-sidebar">
          <h3>Order Summary</h3>

          <div class="summary-items">
            <div *ngFor="let item of (cartService.cart$ | async)" class="summary-item-row">
              <div>
                <img [src]="item.product.images[0]" [alt]="item.product.name" />
                <div>
                  <p>{{ item.product.name }}</p>
                  <small>Qty: {{ item.quantity }}</small>
                </div>
              </div>
              <span>{{ '$' + formatPrice(item.product.price * item.quantity) }}</span>
            </div>
          </div>

          <div class="summary-calculation">
            <div class="calc-row">
              <span>Subtotal:</span>
              <span>{{ '$' + formatPrice(subtotal) }}</span>
            </div>
            <div class="calc-row">
              <span>Shipping:</span>
              <span>{{ '$' + formatPrice(shippingCost) }}</span>
            </div>
            <div class="calc-row">
              <span>Tax (10%):</span>
              <span>{{ '$' + formatPrice(subtotal * 0.1) }}</span>
            </div>
            <div class="calc-row total">
              <span>Total:</span>
              <span>{{ '$' + formatPrice(subtotal + (subtotal * 0.1) + shippingCost) }}</span>
            </div>
          </div>

          <p class="trust-badge">
            ✓ Your payment is secure and encrypted<br>
            ✓ This is an offline prototype
          </p>
        </aside>
      </div>
    </div>
  `,
  styles: [`
    .checkout-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem;
    }

    .checkout-content {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 2rem;
    }

    .form-section {
      background: white;
    }

    .form-group {
      margin-bottom: 2rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid #eee;
    }

    .form-group h2 {
      margin: 0 0 1rem 0;
      font-size: 1.3rem;
    }

    input, select, textarea {
      width: 100%;
      padding: 0.75rem;
      margin-bottom: 1rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      font-family: inherit;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .grid-2 input {
      margin-bottom: 0;
    }

    .option {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
      cursor: pointer;
    }

    .payment-tabs {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .tab {
      flex: 1;
      padding: 0.75rem;
      border: 2px solid #ddd;
      background: white;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .tab.active {
      border-color: #667eea;
      background: #667eea;
      color: white;
    }

    .payment-form {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 4px;
      margin-bottom: 1rem;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      font-size: 1rem;
    }

    .btn-primary {
      background: #667eea;
      color: white;
    }

    .btn-primary:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .btn-large {
      width: 100%;
      padding: 1rem;
    }

    .order-summary-sidebar {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      height: fit-content;
    }

    .order-summary-sidebar h3 {
      margin: 0 0 1rem 0;
    }

    .summary-items {
      margin-bottom: 1rem;
      max-height: 300px;
      overflow-y: auto;
    }

    .summary-item-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      gap: 0.5rem;
    }

    .summary-item-row img {
      width: 50px;
      height: 50px;
      object-fit: cover;
      border-radius: 4px;
    }

    .summary-item-row > div {
      display: flex;
      gap: 0.5rem;
      flex: 1;
      min-width: 0;
    }

    .summary-item-row p {
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-size: 0.9rem;
    }

    .summary-item-row small {
      color: #999;
    }

    .summary-calculation {
      border-top: 1px solid #ddd;
      border-bottom: 1px solid #ddd;
      padding: 1rem 0;
      margin: 1rem 0;
    }

    .calc-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
      font-size: 0.95rem;
    }

    .total {
      font-weight: bold;
      font-size: 1.1rem;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid #ddd;
    }

    .trust-badge {
      font-size: 0.85rem;
      color: #666;
      margin-top: 1rem;
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .checkout-content {
        grid-template-columns: 1fr;
      }

      .order-summary-sidebar {
        order: -1;
      }
    }
  `]
})
export class CheckoutComponent implements OnInit {
  subtotal = 0;
  shippingCost = 0;

  form = {
    shippingAddress: {
      firstName: '',
      lastName: '',
      email: '',
      street: '',
      city: '',
      state: '',
      zip: '',
      country: ''
    },
    shippingMethod: 'standard' as 'standard' | 'express' | 'overnight',
    paymentMethod: 'card' as 'card' | 'paypal',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: ''
  };

  constructor(
    public cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(() => {
      this.subtotal = this.cartService.getCartSubtotal();
    });
    this.subtotal = this.cartService.getCartSubtotal();
  }

  updateTotal(): void {
    switch (this.form.shippingMethod) {
      case 'express':
        this.shippingCost = 20;
        break;
      case 'overnight':
        this.shippingCost = 50;
        break;
      default:
        this.shippingCost = 0;
    }
  }

  isFormValid(): boolean {
    return this.form.shippingAddress.firstName.length > 0 &&
           this.form.shippingAddress.lastName.length > 0 &&
           this.form.shippingAddress.email.length > 0 &&
           this.form.shippingAddress.street.length > 0 &&
           this.form.shippingAddress.city.length > 0 &&
           this.form.shippingAddress.zip.length > 0 &&
           (this.form.paymentMethod === 'paypal' || 
            (this.form.cardName.length > 0 && this.form.cardNumber.length >= 13 && 
             this.form.cardExpiry.length > 0 && this.form.cardCVV.length > 0));
  }

  async placeOrder(): Promise<void> {
    if (!this.isFormValid()) {
      alert('Please fill in all required fields');
      return;
    }

    this.cartService.cart$.subscribe(cartItems => {
      const order: Order = {
        id: '',
        items: cartItems,
        shippingAddress: this.form.shippingAddress,
        shippingMethod: this.form.shippingMethod,
        subtotal: this.subtotal,
        shipping: this.shippingCost,
        tax: this.subtotal * 0.1,
        total: this.subtotal + (this.subtotal * 0.1) + this.shippingCost,
        status: OrderStatus.PENDING,
        date: new Date(),
        estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        paymentMethod: this.form.paymentMethod,
        notes: ''
      };

      const createdOrder = this.orderService.createOrder(order);
      this.cartService.clearCart();
      this.router.navigate(['/order-confirmation', createdOrder.id]);
    }).unsubscribe();
  }

  formatPrice(price: number): string {
    return price.toFixed(2);
  }
}
