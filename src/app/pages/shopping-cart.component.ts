import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartItem } from '../models/product.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="cart-container">
      <h1>Shopping Cart</h1>

      <div *ngIf="(cartService.cart$ | async)?.length! > 0; else emptyCart" class="cart-content">
        <div class="grid">
          <div class="cart-items">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let item of (cartService.cart$ | async)" class="cart-row">
                  <td class="product-info">
                    <img [src]="item.product.images[0]" [alt]="item.product.name" />
                    <div>
                      <a [routerLink]="['/product', item.product.id]">{{ item.product.name }}</a>
                    </div>
                  </td>
                  <td>{{ '$' + item.product.price }}</td>
                  <td>
                    <div class="qty-controls">
                      <button (click)="decreaseQuantity(item)">−</button>
                      <input type="number" [value]="item.quantity" readonly />
                      <button (click)="increaseQuantity(item)">+</button>
                    </div>
                  </td>
                  <td>{{ '$' + (item.product.price * item.quantity).toFixed(2) }}</td>
                  <td>
                    <button (click)="removeItem(item)" class="remove-btn">✕</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="order-summary">
            <h2>Order Summary</h2>
            <div class="summary-item">
              <span>Subtotal:</span>
              <span>{{ '$' + (cartService.getCartSubtotal()).toFixed(2) }}</span>
            </div>
            <div class="summary-item">
              <span>Shipping:</span>
              <select [(ngModel)]="shippingMethod" (change)="updateShipping()">
                <option value="standard">Standard (FREE)</option>
                <option value="express">Express ($20.00)</option>
                <option value="overnight">Overnight ($50.00)</option>
              </select>
              <span>{{ '$' + shippingCost.toFixed(2) }}</span>
            </div>
            <div class="summary-item">
              <span>Tax:</span>
              <span>{{ '$' + ((cartService.getCartSubtotal()) * 0.1).toFixed(2) }}</span>
            </div>
            <div class="total">
              <span>Total:</span>
              <span>{{ '$' + (((cartService.getCartSubtotal()) * 1.1) + shippingCost).toFixed(2) }}</span>
            </div>
            <a routerLink="/checkout" class="btn btn-primary">Proceed to Checkout</a>
          </div>
        </div>

        <div class="actions">
          <a routerLink="/products" class="btn btn-secondary">Continue Shopping</a>
          <button (click)="clearCart()" class="btn btn-secondary">Clear Cart</button>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="empty-cart">
          <p>Your cart is empty</p>
          <a routerLink="/products" class="btn btn-primary">Start Shopping</a>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .cart-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem;
    }

    .cart-content {
      display: grid;
      grid-template-columns: 1fr;
    }

    .grid {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 2rem;
      margin-bottom: 2rem;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    thead {
      background: #f8f9fa;
      border-bottom: 2px solid #eee;
    }

    th, td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #eee;
    }

    .product-info {
      display: flex;
      gap: 1rem;
      align-items: center;
    }

    .product-info img {
      width: 60px;
      height: 60px;
      object-fit: cover;
      border-radius: 4px;
    }

    .product-info a {
      color: #667eea;
      text-decoration: none;
    }

    .qty-controls {
      display: flex;
      align-items: center;
      border: 1px solid #ddd;
      border-radius: 4px;
      width: fit-content;
    }

    .qty-controls button {
      width: 30px;
      height: 30px;
      border: none;
      background: none;
      cursor: pointer;
    }

    .qty-controls input {
      width: 50px;
      border: none;
      text-align: center;
    }

    .remove-btn {
      background: #ff4757;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }

    .order-summary {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      height: fit-content;
    }

    .summary-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #eee;
    }

    .summary-item select {
      flex: 1;
      margin: 0 1rem;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }

    .total {
      display: flex;
      justify-content: space-between;
      font-weight: bold;
      font-size: 1.2rem;
      margin: 1rem 0;
      padding: 1rem 0;
      border-top: 2px solid #ddd;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      text-decoration: none;
      display: block;
      text-align: center;
      margin-top: 1rem;
    }

    .btn-primary {
      background: #667eea;
      color: white;
      width: 100%;
    }

    .btn-secondary {
      background: white;
      color: #667eea;
      border: 2px solid #667eea;
      display: inline-block;
      width: auto;
    }

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }

    .empty-cart {
      text-align: center;
      padding: 3rem;
    }

    @media (max-width: 768px) {
      .grid {
        grid-template-columns: 1fr;
      }

      table {
        font-size: 0.9rem;
      }

      th, td {
        padding: 0.75rem;
      }
    }
  `]
})
export class ShoppingCartComponent implements OnInit {
  shippingMethod = 'standard';
  shippingCost = 0;

  constructor(public cartService: CartService) {}

  ngOnInit(): void {
    this.updateShipping();
  }

  updateShipping(): void {
    switch (this.shippingMethod) {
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

  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity + 1);
  }

  decreaseQuantity(item: CartItem): void {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(item.product.id, item.quantity - 1);
    }
  }

  removeItem(item: CartItem): void {
    this.cartService.removeFromCart(item.product.id);
  }

  clearCart(): void {
    if (confirm('Are you sure you want to clear your cart?')) {
      this.cartService.clearCart();
    }
  }
}
