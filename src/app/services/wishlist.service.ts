import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private platformId = inject(PLATFORM_ID);
  private wishlistItems: Product[] = this.loadWishlist();
  private wishlistSubject = new BehaviorSubject<Product[]>(this.wishlistItems);
  public wishlist$ = this.wishlistSubject.asObservable();

  constructor() {
    this.emitWishlist();
  }

  private loadWishlist(): Product[] {
    if (!isPlatformBrowser(this.platformId)) return [];
    const stored = localStorage.getItem('wishlist');
    return stored ? JSON.parse(stored) : [];
  }

  private saveWishlist(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem('wishlist', JSON.stringify(this.wishlistItems));
    this.emitWishlist();
  }

  private emitWishlist(): void {
    this.wishlistSubject.next([...this.wishlistItems]);
  }

  addToWishlist(product: Product): void {
    if (!this.wishlistItems.find(p => p.id === product.id)) {
      this.wishlistItems.push(product);
      this.saveWishlist();
    }
  }

  removeFromWishlist(productId: string): void {
    this.wishlistItems = this.wishlistItems.filter(p => p.id !== productId);
    this.saveWishlist();
  }

  isInWishlist(productId: string): boolean {
    return this.wishlistItems.some(p => p.id === productId);
  }

  getWishlist(): Product[] {
    return this.wishlistItems;
  }

  getWishlistCount(): number {
    return this.wishlistItems.length;
  }
}
