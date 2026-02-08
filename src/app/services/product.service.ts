import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product, Review } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: '1',
      name: 'Intel® Core™ Ultra 9 Processor 285K',
      category: 'CPU',
      subcategory: 'Central Processing Unit',
      price: 489.99,
      originalPrice: 532.39,
      discount: 25,
      description: 'The Intel® Core™ Ultra 9 Processor 285K is a flagship 24-core (8P+16E) desktop CPU from the "Arrow Lake" generation (LGA 1851 socket), featuring 24 threads, 36MB L3 cache, and up to 5.7 GHz boost clocks',
      images: [
        'https://tse2.mm.bing.net/th/id/OIP.NhTaVIfLfKX2iNGvstuRdAHaFJ?rs=1&pid=ImgDetMain&o=7&rm=3',
        'https://www.pcguide.com/wp-content/uploads/2024/10/Intel-Core-Ultra-9-285K-CPU-on-box-close-up-Image-by-PC-Guide.jpg',
        'https://tse2.mm.bing.net/th/id/OIP.qF0IuqX-wMBdDJcE8ZjA6gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3'
      ],
      dimensions: '20cm x 18cm x 8cm',
      material: 'Aluminum (likely for heat dissipation) and Plastic',
      stock: 13,
      rating: 4.5,
      reviews: [
        {
          id: 'r1',
          author: 'John Doe',
          rating: 5,
          comment: 'Best CPU ON INTEL EVER!!!',
          date: new Date('2024-01-15')
        }
      ],
      tags: ['high-performance', 'gaming', 'desktop']
    },
    {
      id: '2',
      name: 'MSI Gaming RTX 5090 32G Trio OC',
      category: 'GPU',
      subcategory: 'Graphics Card',
      price: 3299.95,
      originalPrice: 2349.99,
      discount: 25,
      description: 'Pleasure yourself with our wireless dildo, designed for maximum satisfaction and convenience',
      images: [
        'https://storage-asset.msi.com/global/picture/image/feature/vga/NVIDIA/new-gen/gb202-300-gaming-trio/images/card-f-1.png',
        'https://cdn.mos.cms.futurecdn.net/icqP7tzjVXKPrQjnnnNwYn-1024-80.jpg'
      ],
      dimensions: '359 mm x 149 mm x 70 mm (3.5-Slot design)',
      material: 'Nickel-plated Copper (baseplate and heat pipes), Aluminum (heatsink fins), and Metal (reinforcing backplate)',
      stock: 100,
      rating: 4.3,
      reviews: [],
      tags: ['gaming', 'high-performance', 'premium']
    },
    {
      id: '3',
      name: 'ASUS ROG Strix Z890-E Gaming WiFi',
      category: 'Motherboard',
      subcategory: 'MOBO',
      price: 299.99,
      description: 'The ASUS ROG Strix Z890-E Gaming WiFi is a high-end motherboard designed for gaming enthusiasts and overclockers.',
      images: ['https://hyperpc.ae/images/catalog/hardware/motherboards/1851/asus/rog-strix-z890-e-gaming/asus-rog-strix-z890-e-gaming.jpg'],
      dimensions: '30.5 cm x 24.4 cm (ATX Form Factor)',
      material: '8-layer PCB (Copper/Resin), Aluminum (VRM and M.2 heatsinks), and Stainless Steel (I/O shield and PCIe SafeSlot reinforcement)',
      stock: 200,
      rating: 4.7,
      reviews: [],
      tags: ['gaming', 'overclocking', 'high-end', 'motherboard']
    },
    {
      id: '4',
      name: 'XPG Lancer ROG DDR5-6600 CL32',
      category: 'Memory',
      subcategory: 'RAM',
      price: 999.99,
      originalPrice: 1299.99,
      discount: 20,
      description: 'High-performance DDR5 RAM with XPG Lancer ROG branding.',
      images: ['https://gland.vn/media/product/15442_86950_ram_desktop_adata_xpg_lancer_rgb_rog_black_ax5u6600c3216g_dclarrog_16gb_2x_8gb_ddr5_6600mhzx__2_.jpg'],
      dimensions: '133.35 x 40 x 8.0 mm',
      material: 'Aluminum (baseplate and heatsink), Plastic (casing)',
      stock: 75,
      rating: 4.6,
      reviews: [],
      tags: ['high-performance', 'gaming', 'DDR5', 'RAM']
    },
    {
      id: '5',
      name: 'Corsair RM1200x Shift (ATX 3.1)',
      category: 'Power Supply',
      subcategory: 'PSU',
      price: 169.99,
      description: 'High-efficiency 1200W power supply with 80+ Gold certification.',
      images: ['https://m.media-amazon.com/images/I/811oS15In2L._AC_SL1500_.jpg'],
      dimensions: '150mm x 86mm x 142mm',
      material: 'Steel (chassis), Polycarbonate (fan blades/Type 5 micro-connectors), and Industrial-grade Japanese 105°C electrolytic capacitors (internal)',
      stock: 150,
      rating: 4.7,
      reviews: [],
      tags: ['power supply', 'gaming', 'high-efficiency']
    },
    {
      id: '6',
      name: 'The Titan-Z Obsidian Gaming PC Prebuilt (Intel Core Ultra 9 285K, RTX 5090, 64GB RAM, 2TB SSD)',
      category: 'Prebuilt PC',
      subcategory: 'Desktops',
      price: 2499.99,
      description: 'High-performance gaming desktop with Intel Core Ultra 9 285K, RTX 5090, 64GB RAM, and 2TB SSD.',
      images: ['https://th.bing.com/th/id/OIP.Kor7VSBYku5oCSxBFwYE-QHaJ3?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3'],

      dimensions: '',
      material: '',
      stock: 9,
      rating: 4.9,
      reviews: [],
      tags: ['gaming', 'high-performance', 'premium', 'prebuilt']
    }
  ];

  private productsSubject = new BehaviorSubject<Product[]>(this.products);

  searchProducts(query: string): Product[] {
    const lowerQuery = query.toLowerCase();
    return this.products.filter(
      p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }

  filterProducts(category?: string, minPrice?: number, maxPrice?: number): Product[] {
    let filtered = this.products;

    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }

    if (minPrice !== undefined) {
      filtered = filtered.filter(p => p.price >= minPrice);
    }

    if (maxPrice !== undefined) {
      filtered = filtered.filter(p => p.price <= maxPrice);
    }

    return filtered;
  }

  getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getCategories(): string[] {
    return Array.from(new Set(this.products.map(p => p.category)));
  }

  getSubcategories(category: string): string[] {
    return Array.from(new Set(this.products.filter(p => p.category === category).map(p => p.subcategory)));
  }

  addReview(productId: string, review: Omit<Review, 'id' | 'date'>): void {
    const product = this.products.find(p => p.id === productId);
    if (product) {
      const newReview: Review = {
        id: Date.now().toString(),
        ...review,
        date: new Date()
      };
      product.reviews.push(newReview);
      this.productsSubject.next([...this.products]);
    }
  }
}
