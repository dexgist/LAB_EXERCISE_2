import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="home">
      <section class="hero">
        <div class="hero-content">
          <h1>Welcome to DexShop</h1>
          <p>Discover amazing PC Components at unbeatable prices</p>
          <a routerLink="/products" class="cta-btn">Shop Now</a>
        </div>
      </section>

      <section class="featured">
        <div class="container">
          <h2>Featured Products</h2>
          <div class="products-grid">
            <a *ngFor="let product of featuredProducts" [routerLink]="['/product', product.id]" class="product-card">
              <div class="image">
                <img [src]="product.images[0]" [alt]="product.name" />
                <span *ngIf="product.discount" class="discount">-{{ product.discount }}%</span>
              </div>
              <div class="info">
                <h3>{{ product.name }}</h3>
                <div class="rating">
                  <span *ngFor="let i of [1,2,3,4,5]" [class.filled]="i <= Math.round(product.rating)">★</span>
                </div>
                <p class="price">
                  <span class="current">{{ '$' + product.price }}</span>
                  <span *ngIf="product.originalPrice" class="original">{{ '$' + product.originalPrice }}</span>
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section class="categories">
        <div class="container">
          <h2>Shop by Category</h2>
          <div class="category-grid">
            <a *ngFor="let category of categories" [routerLink]="['/products']" [queryParams]="{ category }" class="category-card">
              <div class="icon">🛍️</div>
              <h3>{{ category }}</h3>
            </a>
          </div>
        </div>
      </section>

      <section class="benefits">
        <div class="container">
          <div class="benefit-grid">
            <div class="benefit-item">
              <div class="icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div class="benefit-item">
              <div class="icon">💰</div>
              <h3>Money Back</h3>
              <p>30-day guarantee</p>
            </div>
            <div class="benefit-item">
              <div class="icon">🔒</div>
              <h3>Secure</h3>
              <p>Protected checkout</p>
            </div>
            <div class="benefit-item">
              <div class="icon">📞</div>
              <h3>24/7 Support</h3>
              <p>We're here to help</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .hero {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 4rem 1rem;
      text-align: center;
    }

    .hero-content h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .hero-content p {
      font-size: 1.3rem;
      margin-bottom: 2rem;
    }

    .cta-btn {
      display: inline-block;
      background: white;
      color: #667eea;
      padding: 1rem 2rem;
      border-radius: 4px;
      text-decoration: none;
      font-weight: bold;
      font-size: 1.1rem;
    }

    .featured, .categories, .benefits {
      padding: 3rem 0;
    }

    .featured {
      background: #f8f9fa;
    }

    section h2 {
      text-align: center;
      margin-bottom: 2rem;
      font-size: 2rem;
    }

    .products-grid, .category-grid, .benefit-grid {
      display: grid;
      gap: 1.5rem;
    }

    .products-grid, .category-grid {
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    }

    .benefit-grid {
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    }

    .product-card, .category-card {
      background: white;
      border-radius: 8px;
      overflow: hidden;
      text-decoration: none;
      color: inherit;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .product-card:hover, .category-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .image {
      position: relative;
      width: 100%;
      height: 200px;
      background: #f0f0f0;
      overflow: hidden;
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
      padding: 0.5rem 1rem;
      border-radius: 4px;
      font-weight: bold;
    }

    .info {
      padding: 1rem;
    }

    .info h3 {
      margin: 0 0 0.5rem 0;
    }

    .rating {
      display: flex;
      gap: 0.25rem;
      margin: 0.5rem 0;
      font-size: 0.9rem;
    }

    .rating span {
      color: #ddd;
    }

    .rating span.filled {
      color: #ffc107;
    }

    .price {
      margin: 0.5rem 0;
    }

    .current {
      font-weight: bold;
      color: #667eea;
      font-size: 1.2rem;
    }

    .original {
      font-size: 0.9rem;
      color: #999;
      text-decoration: line-through;
      margin-left: 0.5rem;
    }

    .category-card {
      padding: 2rem;
      text-align: center;
      border: 2px solid #eee;
    }

    .category-card:hover {
      border-color: #667eea;
    }

    .category-card .icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .benefit-item {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      text-align: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .benefit-item .icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .benefit-item h3 {
      margin: 0 0 0.5rem 0;
    }

    .benefit-item p {
      margin: 0;
      color: #666;
    }

    @media (max-width: 768px) {
      .hero-content h1 {
        font-size: 1.8rem;
      }

      .products-grid, .category-grid, .benefit-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  categories: string[] = [];
  Math = Math;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    const allProducts = this.productService.filterProducts();
    this.featuredProducts = allProducts.slice(0, 6);
    this.categories = this.productService.getCategories();
  }
}
