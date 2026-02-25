import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number; // percentage
  rating?: number; // 1-5
  available?: boolean;
  stock: number;
  image?: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent {
  products: Product[] = [
    {
      name: 'Intel® Core™ Ultra 9 Processor 285K',
      price: 489.99,
      originalPrice: 532.39,
      discount: 25,
      rating: 5,
      available: true,
      stock: 10,
      image: 'assets/images/intel_cpu.jpg',
    },
    {
      name: 'MSI Gaming RTX 5090 32G Trio OC',
      price: 3299.95,
      originalPrice: 3249.99,
      discount: 25,
      rating: 4,
      available: true,
      stock: 5,
      image: 'assets/images/msi_gpu.jpeg',
    },
    {
      name: 'ASUS ROG Strix Z890-E Gaming WiFi',
      price: 299.99,
      rating: 5,
      available: true,
      stock: 7,
      image: 'assets/images/asus_mb.jpg',
    },
    {
      name: 'XPG Lancer ROG DDR5-6600 CL32',
      price: 999.99,
      originalPrice: 1299.99,
      discount: 20,
      rating: 5,
      available: true,
      stock: 4,
      image: 'assets/images/ram.jpg',
    },
    {
      name: 'Corsair RM1200x Shift (ATX 3.1)',
      price: 169.99,
      rating: 5,
      available: true,
      stock: 9,
      image: 'assets/images/psu.jpg',
    },
  ];

  addToCart(product: Product) {
    if (product.stock > 0) {
      product.stock--;
      if (product.stock === 0) {
        product.available = false;
      }
      alert(product.name + ' added to cart!');
    } else {
      alert(product.name + ' is out of stock');
    }
  }

  createRange(n: number): number[] {
    return Array(n);
  }
}
