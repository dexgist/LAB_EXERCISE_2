import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, CartItem, ProductVariation } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { WishlistService } from '../services/wishlist.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="product-detail" *ngIf="product; else loading">
      <nav class="breadcrumbs">
        <a routerLink="/">Home</a> / <a [routerLink]="['/products']" [queryParams]="{ category: product.category }">{{ product.category }}</a> / {{ product.name }}
      </nav>

      <div class="detail-content">
        <div class="image-gallery">
          <div class="main-image">
            <img [src]="currentImage" [alt]="product.name" />
          </div>
          <div class="thumbnails">
            <img *ngFor="let img of product.images" [src]="img" [alt]="product.name" (click)="currentImage = img" 
                 [class.active]="currentImage === img" class="thumb" />
          </div>
        </div>

        <div class="product-info">
          <h1>{{ product.name }}</h1>

          <div class="rating">
            <span *ngFor="let i of [1,2,3,4,5]" [class.filled]="i <= Math.round(product.rating)">★</span>
            <small>{{ product.rating }}/5 - {{ product.reviews.length }} reviews</small>
          </div>

          <div class="pricing">
            <span class="price">{{ '$' + product.price }}</span>
            <span *ngIf="product.originalPrice" class="original">{{ '$' + product.originalPrice }}</span>
            <span *ngIf="product.discount" class="discount">Save {{ product.discount }}%</span>
          </div>

          <p class="stock" [class.low]="product.stock < 10">
            {{ product.stock > 0 ? 'In Stock (' + product.stock + ' available)' : 'Out of Stock' }}
          </p>

          <div class="description">
            <h3>Description</h3>
            <p>{{ product.description }}</p>
          </div>

          <div class="specs">
            <div><strong>Dimensions:</strong> {{ product.dimensions }}</div>
            <div *ngIf="product.material"><strong>Material:</strong> {{ product.material }}</div>
          </div>

          <div class="variations">
            <label>Quantity</label>
            <div class="qty-selector">
              <button (click)="quantity = quantity > 1 ? quantity - 1 : 1" [disabled]="quantity === 1">−</button>
              <input type="number" [(ngModel)]="quantity" min="1" [max]="product.stock" />
              <button (click)="quantity = quantity < product.stock ? quantity + 1 : product.stock" [disabled]="quantity >= product.stock">+</button>
            </div>
          </div>

          <div class="actions">
            <button (click)="addToCart()" [disabled]="product.stock === 0" class="btn btn-primary">
              {{ product.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
            </button>
            <button (click)="toggleWishlist()" [class.active]="isInWishlist" class="btn btn-secondary">
              {{ isInWishlist ? '❤️ Wishlist' : '🤍 Wishlist' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Reviews Section -->
      <section class="reviews">
        <h2>Reviews</h2>

        <div *ngIf="product.reviews.length > 0; else noReviews" class="reviews-list">
          <div *ngFor="let review of product.reviews" class="review">
            <strong>{{ review.author }}</strong> - 
            <span class="review-rating">
              <span *ngFor="let i of [1,2,3,4,5]" [class.filled]="i <= review.rating">★</span>
            </span>
            <p>{{ review.comment }}</p>
          </div>
        </div>
        <ng-template #noReviews><p>No reviews yet</p></ng-template>

        <div class="add-review">
          <h3>Add a Review</h3>
          <input type="text" placeholder="Your Name" [(ngModel)]="newReview.author" />
          <select [(ngModel)]="newReview.rating">
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
          <textarea placeholder="Your review..." [(ngModel)]="newReview.comment" minlength="10"></textarea>
          <button (click)="submitReview()" class="btn btn-primary">Submit Review</button>
        </div>
      </section>
    </div>

    <ng-template #loading><div class="loading">Loading...</div></ng-template>
  `,
  styles: [`
    .product-detail {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem;
    }

    .breadcrumbs {
      margin-bottom: 2rem;
      font-size: 0.9rem;
      color: #666;
    }

    .breadcrumbs a {
      color: #667eea;
      text-decoration: none;
    }

    .detail-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      margin-bottom: 3rem;
    }

    .image-gallery {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .main-image {
      width: 100%;
      height: 400px;
      background: #f0f0f0;
      border-radius: 8px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .main-image img {
      max-width: 100%;
      max-height: 100%;
      object-fit: cover;
    }

    .thumbnails {
      display: flex;
      gap: 0.5rem;
      overflow-x: auto;
    }

    .thumb {
      width: 80px;
      height: 80px;
      border: 2px solid #ddd;
      border-radius: 4px;
      cursor: pointer;
      object-fit: cover;
    }

    .thumb.active {
      border-color: #667eea;
    }

    .product-info h1 {
      margin: 0 0 1rem 0;
      font-size: 1.8rem;
    }

    .rating {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .rating span.filled {
      color: #ffc107;
    }

    .pricing {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
      font-size: 1.5rem;
    }

    .price {
      font-weight: bold;
      color: #667eea;
    }

    .original {
      color: #999;
      text-decoration: line-through;
    }

    .discount {
      background: #ff4757;
      color: white;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.9rem;
    }

    .stock {
      padding: 0.5rem 0;
      color: #28a745;
      font-weight: bold;
    }

    .stock.low {
      color: #ffc107;
    }

    .description, .specs {
      margin: 1.5rem 0;
      padding: 1rem 0;
      border-top: 1px solid #eee;
    }

    .variations {
      margin: 1.5rem 0;
    }

    .qty-selector {
      display: flex;
      align-items: center;
      border: 1px solid #ddd;
      border-radius: 4px;
      width: fit-content;
      margin-top: 0.5rem;
    }

    .qty-selector button {
      width: 40px;
      height: 40px;
      border: none;
      background: #f0f0f0;
      cursor: pointer;
      font-size: 1.2rem;
    }

    .qty-selector button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .qty-selector input {
      width: 60px;
      border: none;
      text-align: center;
      font-size: 1rem;
    }

    .actions {
      display: flex;
      gap: 1rem;
      margin: 2rem 0;
    }

    .btn {
      flex: 1;
      padding: 1rem;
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

    .btn-primary:hover:not(:disabled) {
      background: #5a67d8;
    }

    .btn-primary:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .btn-secondary {
      background: white;
      color: #667eea;
      border: 2px solid #667eea;
    }

    .btn-secondary:hover {
      background: #667eea;
      color: white;
    }

    .btn-secondary.active {
      background: #ff69b4;
      border-color: #ff69b4;
      color: white;
    }

    .reviews {
      border-top: 2px solid #eee;
      padding-top: 2rem;
    }

    .reviews-list {
      margin: 1.5rem 0;
    }

    .review {
      border: 1px solid #eee;
      padding: 1rem;
      margin-bottom: 1rem;
      border-radius: 4px;
    }

    .review-rating {
      margin: 0 0.5rem;
    }

    .review-rating span.filled {
      color: #ffc107;
    }

    .add-review {
      margin-top: 2rem;
      padding: 1.5rem;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .add-review input,
    .add-review select,
    .add-review textarea {
      width: 100%;
      margin-bottom: 1rem;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-family: inherit;
      font-size: 1rem;
    }

    .loading {
      text-align: center;
      padding: 2rem;
    }

    @media (max-width: 768px) {
      .detail-content {
        grid-template-columns: 1fr;
      }

      .main-image {
        height: 300px;
      }

      .actions {
        flex-direction: column;
      }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product: Product | null | undefined = null;
  currentImage = '';
  quantity = 1;
  isInWishlist = false;
  Math = Math;

  newReview = {
    author: '',
    rating: 5,
    comment: ''
  };

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.product = this.productService.getProductById(params['id']);
      if (this.product) {
        this.currentImage = this.product.images[0];
        this.checkWishlist();
      }
    });
  }

  checkWishlist(): void {
    if (this.product) {
      this.isInWishlist = this.wishlistService.isInWishlist(this.product.id);
    }
  }

  addToCart(): void {
    if (this.product) {
      const cartItem: CartItem = {
        product: this.product,
        quantity: this.quantity,
        selectedVariation: { quantity: this.quantity }
      };
      this.cartService.addToCart(cartItem);
      alert(`${this.product.name} added to cart!`);
      this.quantity = 1;
    }
  }

  toggleWishlist(): void {
    if (this.product) {
      if (this.isInWishlist) {
        this.wishlistService.removeFromWishlist(this.product.id);
      } else {
        this.wishlistService.addToWishlist(this.product);
      }
      this.checkWishlist();
    }
  }

  submitReview(): void {
    if (this.product && this.newReview.author && this.newReview.comment.length >= 10) {
      this.productService.addReview(this.product.id, {
        author: this.newReview.author,
        rating: this.newReview.rating,
        comment: this.newReview.comment
      });
      alert('Thank you for your review!');
      this.newReview = { author: '', rating: 5, comment: '' };
    }
  }
}
