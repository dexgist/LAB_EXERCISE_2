import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product, CartItem } from '../models/product.model';
import { WishlistService } from '../services/wishlist.service';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="wishlist-container">
      <h1>My Wishlist</h1>

      <div *ngIf="wishlistProducts.length > 0; else emptyWishlist" class="wishlist-content">
        <div class="products-grid">
          <div *ngFor="let product of wishlistProducts" class="product-card">
            <a [routerLink]="['/product', product.id]" class="image-link">
              <div class="image">
                <img [src]="product.images[0]" [alt]="product.name" />
                <span *ngIf="product.discount" class="discount">-{{ product.discount }}%</span>
              </div>
            </a>
            <div class="info">
              <a [routerLink]="['/product', product.id]" class="product-name">{{ product.name }}</a>
              <div class="rating">
                <span *ngFor="let i of [1,2,3,4,5]" [class.filled]="i <= Math.round(product.rating)">★</span>
                <small>({{ product.reviews.length }})</small>
              </div>
              <p class="price">
                <span class="current">{{ '$' + product.price }}</span>
                <span *ngIf="product.originalPrice" class="original">{{ '$' + product.originalPrice }}</span>
              </p>
              <div class="actions">
                <button (click)="addToCart(product)" [disabled]="product.stock === 0" class="btn btn-primary">
                  {{ product.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
                </button>
                <button (click)="removeFromWishlist(product.id)" class="btn btn-danger">
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="actions-row">
          <a routerLink="/products" class="btn btn-secondary">Continue Shopping</a>
        </div>
      </div>

      <ng-template #emptyWishlist>
        <div class="empty-wishlist">
          <div class="empty-icon">🤍</div>
          <p>Your wishlist is empty</p>
          <a routerLink="/products" class="btn btn-primary">Start Shopping</a>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .wishlist-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem;
    }

    .wishlist-content {
      margin-top: 2rem;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .product-card {
      background: white;
      border: 1px solid #eee;
      border-radius: 8px;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .image-link {
      text-decoration: none;
      display: block;
    }

    .image {
      position: relative;
      width: 100%;
      height: 180px;
      background: #f0f0f0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .discount {
      position: absolute;
      top: 10px;
      right: 10px;
      background: #ff4757;
      color: white;
      padding: 0.5rem 0.75rem;
      border-radius: 4px;
      font-weight: bold;
      font-size: 0.85rem;
    }

    .info {
      padding: 1rem;
    }

    .product-name {
      display: block;
      text-decoration: none;
      color: #333;
      font-weight: bold;
      margin-bottom: 0.5rem;
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .product-name:hover {
      color: #667eea;
    }

    .rating {
      display: flex;
      gap: 0.25rem;
      font-size: 0.85rem;
      margin-bottom: 0.5rem;
    }

    .rating span.filled {
      color: #ffc107;
    }

    .rating span:not(.filled) {
      color: #ddd;
    }

    .price {
      margin: 0.5rem 0;
      font-weight: bold;
    }

    .current {
      color: #667eea;
      font-size: 1.1rem;
    }

    .original {
      font-size: 0.85rem;
      color: #999;
      text-decoration: line-through;
      margin-left: 0.5rem;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
      margin-top: 1rem;
    }

    .btn {
      flex: 1;
      padding: 0.65rem 0.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      font-size: 0.85rem;
    }

    .btn-primary {
      background: #667eea;
      color: white;
    }

    .btn-primary:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .btn-danger {
      background: #ff4757;
      color: white;
    }

    .actions-row {
      text-align: center;
      margin-top: 2rem;
    }

    .btn-secondary {
      display: inline-block;
      background: white;
      color: #667eea;
      border: 2px solid #667eea;
      padding: 0.75rem 2rem;
      text-decoration: none;
    }

    .empty-wishlist {
      text-align: center;
      padding: 3rem;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .empty-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .empty-wishlist p {
      font-size: 1.2rem;
      color: #666;
      margin-bottom: 1rem;
    }

    @media (max-width: 768px) {
      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      }
    }
  `]
})
export class WishlistComponent implements OnInit {
  wishlistProducts: Product[] = [];
  Math = Math;

  constructor(
    private wishlistService: WishlistService,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.wishlistService.wishlist$.subscribe(wishlistIds => {
      this.wishlistProducts = wishlistIds;
    });
  }

  addToCart(product: Product): void {
    const cartItem: CartItem = {
      product,
      quantity: 1,
      selectedVariation: { quantity: 1 }
    };
    this.cartService.addToCart(cartItem);
    alert(`${product.name} added to cart!`);
  }

  removeFromWishlist(productId: string): void {
    this.wishlistService.removeFromWishlist(productId);
  }
}
