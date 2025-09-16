import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
  rating: number;
  inStock: boolean;
  description: string;
}

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  products: Product[] = [
    {
      id: 1,
      name: 'Batería 12V 70Ah Premium',
      price: 159.99,
      originalPrice: 189.99,
      image: 'assets/products/bateria.png',
      category: 'Eléctrico',
      brand: 'Bosch',
      rating: 4.7,
      inStock: true,
      description: 'Batería de arranque de larga duración'
    },
    {
      id: 2,
      name: 'Pastillas de Freno Delanteras',
      price: 89.99,
      originalPrice: 120.00,
      image: 'assets/products/frenos.png',
      category: 'Frenos',
      brand: 'Brembo',
      rating: 4.8,
      inStock: true,
      description: 'Pastillas de freno de alta calidad'
    },
    {
      id: 3,
      name: 'Amortiguadores Delanteros',
      price: 299.99,
      originalPrice: 350.00,
      image: 'assets/products/suspension.png',
      category: 'Suspensión',
      brand: 'Bilstein',
      rating: 4.9,
      inStock: true,
      description: 'Amortiguadores para suspensión delantera'
    },
    {
      id: 4,
      name: 'Bujías de Encendido NGK',
      price: 24.99,
      image: 'assets/products/bujias.png',
      category: 'Motor',
      brand: 'NGK',
      rating: 4.6,
      inStock: true,
      description: 'Bujías de encendido de alta calidad'
    },
    {
      id: 5,
      name: 'Faros Delanteros LED',
      price: 129.99,
      originalPrice: 160.00,
      image: 'assets/products/faros.png',
      category: 'Eléctrico',
      brand: 'Philips',
      rating: 4.9,
      inStock: true,
      description: 'Faros LED delanteros de alta luminosidad'
    },
    {
      id: 6,
      name: 'Caño de Escape Deportivo',
      price: 199.99,
      image: 'assets/products/escape.png',
      category: 'Escape',
      brand: 'Akrapovic',
      rating: 4.5,
      inStock: true,
      description: 'Caño de escape deportivo de acero inoxidable'
    }
  ];

  filteredProducts: Product[] = this.products;
  sortBy: string = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';

  sortProducts(event: Event) {
    const target = event.target as HTMLSelectElement;
    const sortBy = target.value;
    this.sortBy = sortBy;
    
    this.filteredProducts.sort((a, b) => {
      let aValue: any;
      let bValue: any;
      
      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'brand':
          aValue = a.brand.toLowerCase();
          bValue = b.brand.toLowerCase();
          break;
        default:
          return 0;
      }
      
      if (this.sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });
  }

  trackByProductId(index: number, product: Product): number {
    return product.id;
  }

  getStars(rating: number): string[] {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('full');
    }

    if (hasHalfStar) {
      stars.push('half');
    }

    while (stars.length < 5) {
      stars.push('empty');
    }

    return stars;
  }

  getDiscountPercentage(originalPrice: number, currentPrice: number): number {
    return Math.round((1 - currentPrice / originalPrice) * 100);
  }
}
