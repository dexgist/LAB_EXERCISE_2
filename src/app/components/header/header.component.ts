import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="header-container">
        <div class="logo">
          <a routerLink="/" class="logo-link">🛍️ DexShop</a>
        </div>

        <div class="search-container">
          <input
            type="text"
            placeholder="Search products..."
            [(ngModel)]="searchQuery"
            (keyup.enter)="search()"
            (input)="onSearchInput()"
            class="search-input"
          />
          <button (click)="search()" class="search-btn">Search</button>
          
          <div class="search-suggestions" *ngIf="showSuggestions && filteredProducts().length > 0">
            <div *ngFor="let product of filteredProducts().slice(0, 5)" 
                 (click)="selectProduct(product.id)"
                 class="suggestion-item">
              {{ product.name }}
            </div>
          </div>
        </div>

        <nav class="nav-icons">
          <a routerLink="/wishlist" class="nav-link" title="Wishlist">
            ❤️ <span class="badge" *ngIf="wishlistCount() > 0">{{ wishlistCount() }}</span>
          </a>
          <a routerLink="/cart" class="nav-link" title="Shopping Cart">
            🛒 <span class="badge" *ngIf="cartCount() > 0">{{ cartCount() }}</span>
          </a>
          <a routerLink="/track-order" class="nav-link" title="Track Order">📦</a>
        </nav>
      </div>

      <nav class="category-nav">
        <a routerLink="/" [routerLinkActiveOptions]="{ exact: true }" routerLinkActive="active">
          All Products
        </a>
        <a *ngFor="let category of categories" 
           [routerLink]="['/products']"
           [queryParams]="{ category }"
           routerLinkActive="active">
          {{ category }}
        </a>
      </nav>
    </header>
  `,
  styles: [`
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .header-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .logo-link {
      color: white;
      text-decoration: none;
      font-size: 1.8rem;
      font-weight: bold;
    }

    .search-container {
      flex: 1;
      position: relative;
      display: flex;
      gap: 0.5rem;
    }

    .search-input {
      flex: 1;
      padding: 0.75rem;
      border: none;
      border-radius: 4px 0 0 4px;
      font-size: 1rem;
    }

    .search-btn {
      padding: 0.75rem 1.5rem;
      background: rgba(255,255,255,0.2);
      color: white;
      border: none;
      border-radius: 0 4px 4px 0;
      cursor: pointer;
      font-weight: bold;
    }

    .search-suggestions {
      position: absolute;
      top: 100%;
      left: 0;
      right: 4rem;
      background: white;
      color: black;
      border: 1px solid #ddd;
      max-height: 200px;
      overflow-y: auto;
      border-radius: 0 0 4px 4px;
      z-index: 10;
    }

    .suggestion-item {
      padding: 0.75rem 1rem;
      cursor: pointer;
      border-bottom: 1px solid #eee;
    }

    .suggestion-item:hover {
      background: #f5f5f5;
    }

    .nav-icons {
      display: flex;
      gap: 1.5rem;
    }

    .nav-link {
      color: white;
      text-decoration: none;
      position: relative;
      font-size: 1.5rem;
    }

    .badge {
      position: absolute;
      top: -0.5rem;
      right: -0.5rem;
      background: #ff4757;
      color: white;
      border-radius: 50%;
      width: 1.5rem;
      height: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: bold;
    }

    .category-nav {
      display: flex;
      border-top: 1px solid rgba(255,255,255,0.2);
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .category-nav a {
      flex: 1;
      padding: 0.75rem;
      color: white;
      text-decoration: none;
      text-align: center;
      border-right: 1px solid rgba(255,255,255,0.2);
    }

    .category-nav a:last-child {
      border-right: none;
    }

    .category-nav a:hover,
    .category-nav a.active {
      background: rgba(0,0,0,0.2);
    }

    @media (max-width: 768px) {
      .header-container {
        flex-direction: column;
        gap: 1rem;
      }

      .category-nav {
        flex-wrap: wrap;
        padding: 0;
      }

      .category-nav a {
        flex: 1 1 50%;
      }
    }
  `]
})
export class HeaderComponent implements OnInit {
  searchQuery = '';
  showSuggestions = false;
  cartCount = signal(0);
  wishlistCount = signal(0);
  categories: string[] = [];
  filteredProducts = signal<any[]>([]);

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(() => {
      this.cartCount.set(this.cartService.getCartCount());
    });

    this.wishlistService.wishlist$.subscribe(() => {
      this.wishlistCount.set(this.wishlistService.getWishlistCount());
    });

    this.categories = this.productService.getCategories();
  }

  onSearchInput(): void {
    this.showSuggestions = this.searchQuery.length > 0;
    if (this.searchQuery.length > 0) {
      this.filteredProducts.set(
        this.productService.searchProducts(this.searchQuery)
      );
    }
  }

  search(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/products'], {
        queryParams: { keyword: this.searchQuery }
      });
      this.showSuggestions = false;
    }
  }

  selectProduct(productId: string): void {
    this.router.navigate(['/product', productId]);
    this.showSuggestions = false;
    this.searchQuery = '';
  }
}
