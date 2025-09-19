import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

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
export class ProductsComponent implements OnInit, AfterViewInit {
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

  ngOnInit() {
    // Configurar estados iniciales para animaciones
    this.initializeAnimations();
  }

  ngAfterViewInit() {
    // Ejecutar animaciones después de que la vista esté lista
    this.animateOnLoad();
  }

  private initializeAnimations() {
    // Configurar estados iniciales para elementos que se van a animar
    gsap.set('.products-header', { opacity: 0, y: -50, scale: 0.8 });
    gsap.set('.sort-controls', { opacity: 0, x: 50 });
    gsap.set('.product-card', { 
      opacity: 0, 
      y: 80, 
      scale: 0.7, 
      rotationY: 15,
      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)'
    });
  }

  private animateOnLoad() {
    // Timeline para animar la entrada de los productos
    const tl = gsap.timeline({ delay: 0.3 }); // Delay reducido para mayor fluidez

    // Animar el header de productos con efecto más dramático
    tl.fromTo('.products-header', 
      { opacity: 0, y: -50, scale: 0.8 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'back.out(1.7)'
      }
    )
    // Animar los controles de ordenamiento
    .fromTo('.sort-controls',
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.4')
    // Animar las cards de productos con efectos más bonitos
    .fromTo('.product-card', 
      { 
        opacity: 0, 
        y: 80, 
        scale: 0.7,
        rotationY: 15
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        duration: 0.8,
        stagger: {
          amount: 0.6,
          from: 'start'
        },
        ease: 'back.out(1.4)'
      }, '-=0.2')
    // Efecto final de brillo en las cards
    .to('.product-card', {
      boxShadow: '0 10px 30px rgba(189, 224, 0, 0.2)',
      duration: 0.3,
      stagger: 0.05,
      ease: 'power2.out'
    }, '-=0.3')
    .to('.product-card', {
      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
      duration: 0.4,
      stagger: 0.05,
      ease: 'power2.out'
    });
  }

  private animateProductHover(element: HTMLElement, isHover: boolean) {
    gsap.to(element, {
      scale: isHover ? 1.02 : 1,
      y: isHover ? -3 : 0,
      duration: 0.15,
      ease: 'power2.out'
    });
  }

  onProductHover(event: MouseEvent, isHover: boolean) {
    const card = event.currentTarget as HTMLElement;
    this.animateProductHover(card, isHover);
  }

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
