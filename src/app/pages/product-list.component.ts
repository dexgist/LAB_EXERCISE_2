import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, CartItem, ProductVariation } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="products-container">
      <nav class="breadcrumbs">
        <a routerLink="/">Home</a> / {{ currentCategory || 'All Products' }}
      </nav>

      <div class="content">
        <aside class="filters">
          <h3>Filters</h3>
          
          <div class="filter-group">
            <label>
              <input type="checkbox" [(ngModel)]="filters.onSaleOnly" (change)="applyFilters()" />
              On Sale Only
            </label>
          </div>

          <div class="filter-group">
            <h4>Price Range</h4>
            <div class="price-inputs">
              <input type="number" min="0" [(ngModel)]="filters.minPrice" (change)="applyFilters()" placeholder="Low" />
              <span class="sep">—</span>
              <input type="number" min="0" [(ngModel)]="filters.maxPrice" (change)="applyFilters()" placeholder="Max" />
            </div>
            <p>{{ '$' + filters.minPrice + ' - $' + filters.maxPrice }}</p>
          </div>

          <div class="filter-group">
            <h4>Category</h4>
            <select [(ngModel)]="filters.category" (change)="applyFilters()">
              <option value="">All Categories</option>
              <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>
            </select>
          </div>

          <div class="filter-group">
            <h4>Sort By</h4>
            <select [(ngModel)]="sortBy" (change)="applySorting()">
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </aside>

        <main class="products-main">
          <h2>{{ currentCategory || 'All Products' }} ({{ filteredProducts().length }})</h2>

          <div *ngIf="filteredProducts().length > 0; else noProducts" class="products-grid">
            <a *ngFor="let product of filteredProducts()" [routerLink]="['/product', product.id]" class="product-card">
              <div class="image">
                <img [src]="product.images[0]" [alt]="product.name" />
                <span *ngIf="product.discount" class="discount">-{{ product.discount }}%</span>
              </div>
              <div class="info">
                <h3>{{ product.name }}</h3>
                <div class="rating">
                  <span *ngFor="let i of [1,2,3,4,5]" [class.filled]="i <= Math.round(product.rating)">★</span>
                  <small>({{ product.reviews.length }})</small>
                </div>
                <p class="price">
                  <span>{{ '$' + product.price }}</span>
                  <span *ngIf="product.originalPrice" class="original">{{ '$' + product.originalPrice }}</span>
                </p>
              </div>
            </a>
          </div>

          <ng-template #noProducts>
            <div class="no-products">
              <p>No products found</p>
              <button (click)="resetFilters()" class="btn">Reset Filters</button>
            </div>
          </ng-template>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .products-container {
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

    .content {
      display: grid;
      grid-template-columns: 250px 1fr;
      gap: 2rem;
    }

    .filters {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      height: fit-content;
    }

    .filter-group {
      margin-bottom: 1.5rem;
    }

    .filter-group h4 {
      margin: 0.5rem 0;
    }

    .filter-group label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
    }

    .filter-group select,
    .filter-group input[type="range"],
    .filter-group input[type="number"] {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }

    .price-inputs {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }

    .price-inputs input[type="number"] {
      width: 100%;
      box-sizing: border-box;
    }

    .price-inputs .sep {
      color: #666;
      font-weight: bold;
      padding: 0 0.25rem;
      user-select: none;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 1.5rem;
    }

    .product-card {
      background: white;
      border: 1px solid #eee;
      border-radius: 8px;
      overflow: hidden;
      text-decoration: none;
      color: inherit;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .image {
      position: relative;
      width: 100%;
      height: 150px;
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
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-weight: bold;
      font-size: 0.85rem;
    }

    .info {
      padding: 1rem;
    }

    .info h3 {
      margin: 0 0 0.5rem 0;
      font-size: 0.95rem;
      line-height: 1.2;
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
      font-weight: bold;
      color: #667eea;
    }

    .original {
      font-size: 0.85rem;
      color: #999;
      text-decoration: line-through;
      margin-left: 0.5rem;
    }

    .no-products {
      grid-column: 1 / -1;
      text-align: center;
      padding: 3rem;
    }

    .btn {
      background: #667eea;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      margin-top: 1rem;
    }

    @media (max-width: 768px) {
      .content {
        grid-template-columns: 1fr;
      }

      .filters {
        display: none;
      }

      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
      }
    }
  `]
})
export class ProductListComponent implements OnInit {
  filteredProducts = signal<Product[]>([]);
  categories: string[] = [];
  currentCategory: string | null = null;
  sortBy = 'newest';
  Math = Math;

  filters = {
    category: '',
    minPrice: 0,
    maxPrice: 500,
    onSaleOnly: false
  };

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.categories = this.productService.getCategories();
    
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.filters.category = params['category'];
        this.currentCategory = params['category'];
      }
      if (params['keyword']) {
        const results = this.productService.searchProducts(params['keyword']);
        this.filteredProducts.set(results);
        this.currentCategory = `Search: ${params['keyword']}`;
      } else {
        this.applyFilters();
      }
    });
  }

  applyFilters(): void {
    let products = this.productService.filterProducts(
      this.filters.category || undefined,
      this.filters.minPrice,
      this.filters.maxPrice
    );

    if (this.filters.onSaleOnly) {
      products = products.filter(p => p.discount && p.discount > 0);
    }

    this.filteredProducts.set(products);
    this.applySorting();
  }

  applySorting(): void {
    const products = [...this.filteredProducts()];

    switch (this.sortBy) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
    }

    this.filteredProducts.set(products);
  }

  resetFilters(): void {
    this.filters = {
      category: '',
      minPrice: 0,
      maxPrice: 500,
      onSaleOnly: false
    };
    this.sortBy = 'newest';
    this.currentCategory = null;
    this.applyFilters();
  }
}
