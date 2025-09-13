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
      name: 'Pastillas de Freno Delanteras Premium',
      price: 89.99,
      originalPrice: 120.00,
      image: 'assets/images/products/brake-pads.jpg',
      category: 'Frenos',
      brand: 'Brembo',
      rating: 4.8,
      inStock: true,
      description: 'Pastillas de freno de alta calidad para máximo rendimiento'
    },
    {
      id: 2,
      name: 'Filtro de Aceite Universal',
      price: 24.99,
      image: 'assets/images/products/oil-filter.jpg',
      category: 'Motor',
      brand: 'Mann Filter',
      rating: 4.6,
      inStock: true,
      description: 'Filtro de aceite de alta eficiencia para motor'
    },
    {
      id: 3,
      name: 'Amortiguadores Traseros Sport',
      price: 299.99,
      originalPrice: 350.00,
      image: 'assets/images/products/shock-absorbers.jpg',
      category: 'Suspensión',
      brand: 'Bilstein',
      rating: 4.9,
      inStock: true,
      description: 'Amortiguadores deportivos para mejor manejo'
    },
    {
      id: 4,
      name: 'Batería 12V 70Ah',
      price: 159.99,
      image: 'assets/images/products/battery.jpg',
      category: 'Eléctrico',
      brand: 'Bosch',
      rating: 4.7,
      inStock: false,
      description: 'Batería de arranque de larga duración'
    },
    {
      id: 5,
      name: 'Discos de Freno Ventilados',
      price: 179.99,
      originalPrice: 220.00,
      image: 'assets/images/products/brake-discs.jpg',
      category: 'Frenos',
      brand: 'ATE',
      rating: 4.5,
      inStock: true,
      description: 'Discos de freno ventilados para mejor refrigeración'
    },
    {
      id: 6,
      name: 'Kit de Embrague Completo',
      price: 449.99,
      image: 'assets/images/products/clutch-kit.jpg',
      category: 'Transmisión',
      brand: 'LuK',
      rating: 4.8,
      inStock: true,
      description: 'Kit completo de embrague con disco, plato y cojinete'
    },
    {
      id: 7,
      name: 'Neumáticos 205/55R16',
      price: 89.99,
      image: 'assets/images/products/tires.jpg',
      category: 'Neumáticos',
      brand: 'Michelin',
      rating: 4.6,
      inStock: true,
      description: 'Neumáticos de alta calidad para todas las estaciones'
    },
    {
      id: 8,
      name: 'Faros LED H7',
      price: 129.99,
      originalPrice: 160.00,
      image: 'assets/images/products/led-headlights.jpg',
      category: 'Eléctrico',
      brand: 'Philips',
      rating: 4.9,
      inStock: true,
      description: 'Faros LED de alta luminosidad y bajo consumo'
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
