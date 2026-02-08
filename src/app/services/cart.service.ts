import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/product.model';
import { PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private platformId = inject(PLATFORM_ID);
  private cartItems: CartItem[] = this.loadCart();
  private cartSubject = new BehaviorSubject<CartItem[]>(this.cartItems);
  public cart$ = this.cartSubject.asObservable();

  constructor() {
    this.emitCart();
  }

  private loadCart(): CartItem[] {
    if (!isPlatformBrowser(this.platformId)) return [];
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  }

  private saveCart(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.emitCart();
  }

  private emitCart(): void {
    this.cartSubject.next([...this.cartItems]);
  }

  addToCart(item: CartItem): void {
    const existingItem = this.cartItems.find(
      ci =>
        ci.product.id === item.product.id &&
        JSON.stringify(ci.selectedVariation) === JSON.stringify(item.selectedVariation)
    );

    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      this.cartItems.push(item);
    }
    this.saveCart();
  }

  removeFromCart(productId: string, variation?: any): void {
    this.cartItems = this.cartItems.filter(
      ci =>
        !(
          ci.product.id === productId &&
          (!variation || JSON.stringify(ci.selectedVariation) === JSON.stringify(variation))
        )
    );
    this.saveCart();
  }

  updateQuantity(productId: string, quantity: number): void {
    const item = this.cartItems.find(ci => ci.product.id === productId);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        this.saveCart();
      }
    }
  }

  clearCart(): void {
    this.cartItems = [];
    this.saveCart();
  }

  getCart(): CartItem[] {
    return this.cartItems;
  }

  getCartCount(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  getCartTotal(): number {
    return this.cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }

  getCartSubtotal(): number {
    return this.cartItems.reduce((total, item) => {
      const itemPrice = item.product.originalPrice || item.product.price;
      return total + itemPrice * item.quantity;
    }, 0);
  }
}
