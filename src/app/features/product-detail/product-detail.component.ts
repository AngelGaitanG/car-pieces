import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

export interface Product {
  id: string;
  name: string;
  description: string;
  fullDescription?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  mainImage: string;
  images?: string[];
  rating: number;
  reviewCount: number;
  features?: string[];
  specifications?: { [key: string]: string };
  reviews?: Review[];
  variants?: string[];
  inStock: boolean;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: Date;
}

export interface RelatedProduct {
  id: string;
  name: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  relatedProducts: RelatedProduct[] = [];
  selectedImage: string = '';
  selectedVariant: string = '';
  quantity: number = 1;
  activeTab: string = 'description';
  loading: boolean = true;
  error: string = '';

  // Mock data for demonstration
  private mockProduct: Product = {
    id: '1',
    name: 'Filtro de Aceite Premium',
    description: 'Filtro de aceite de alta calidad para motores de automóvil. Garantiza una filtración óptima y protege el motor.',
    fullDescription: 'Este filtro de aceite premium está diseñado con tecnología avanzada para proporcionar una filtración superior. Fabricado con materiales de alta calidad que garantizan durabilidad y rendimiento excepcional. Compatible con una amplia gama de vehículos y motores.',
    price: 25.99,
    originalPrice: 32.99,
    discount: 21,
    mainImage: '/assets/images/oil-filter-main.svg',
    images: [
      '/assets/images/oil-filter-main.svg'
    ],
    rating: 4.5,
    reviewCount: 128,
    features: [
      'Filtración de alta eficiencia',
      'Material resistente a altas temperaturas',
      'Fácil instalación',
      'Compatible con múltiples marcas',
      'Garantía de 2 años'
    ],
    specifications: {
      'Marca': 'AutoParts Pro',
      'Modelo': 'APF-2024',
      'Diámetro': '76mm',
      'Altura': '85mm',
      'Rosca': 'M20 x 1.5',
      'Material': 'Acero y papel sintético',
      'Compatibilidad': 'Toyota, Honda, Nissan, Ford'
    },
    reviews: [
      {
        id: '1',
        userName: 'Carlos M.',
        rating: 5,
        comment: 'Excelente calidad, muy fácil de instalar. Lo recomiendo totalmente.',
        date: new Date('2024-01-15')
      },
      {
        id: '2',
        userName: 'Ana L.',
        rating: 4,
        comment: 'Buen producto, cumple con las expectativas. Precio justo.',
        date: new Date('2024-01-10')
      }
    ],
    variants: ['Estándar', 'Premium', 'Racing'],
    inStock: true
  };

  private mockRelatedProducts: RelatedProduct[] = [
    {
      id: '2',
      name: 'Filtro de Aire Deportivo',
      price: 45.99,
      image: '/assets/images/air-filter.jpg'
    },
    {
      id: '3',
      name: 'Aceite Motor 5W-30',
      price: 35.50,
      image: '/assets/images/motor-oil.jpg'
    },
    {
      id: '4',
      name: 'Bujías Iridium',
      price: 89.99,
      image: '/assets/images/spark-plugs.jpg'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const productId = params['id'];
      this.loadProduct(productId);
    });
  }

  private loadProduct(productId: string): void {
    this.loading = true;
    this.error = '';

    // Simulate API call with setTimeout
    setTimeout(() => {
      try {
        // In a real app, this would be an HTTP service call
        this.product = this.mockProduct;
        this.selectedImage = this.product?.mainImage || '';
        this.selectedVariant = this.product.variants?.[0] || '';
        this.relatedProducts = this.mockRelatedProducts;
        this.loading = false;
      } catch (error) {
        this.error = 'Error al cargar el producto';
        this.loading = false;
      }
    }, 1000);
  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }

  increaseQuantity(): void {
    if (this.quantity < 99) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (!this.product) return;

    const cartItem = {
      productId: this.product.id,
      name: this.product.name,
      price: this.product.price,
      quantity: this.quantity,
      variant: this.selectedVariant,
      image: this.product.mainImage
    };

    // In a real app, this would call a cart service
    console.log('Agregado al carrito:', cartItem);
    
    // Show success message (you could implement a toast service)
    alert(`${this.product.name} agregado al carrito (${this.quantity} unidades)`);
  }

  addToWishlist(): void {
    if (!this.product) return;

    // In a real app, this would call a wishlist service
    console.log('Agregado a lista de deseos:', this.product.id);
    
    // Show success message
    alert(`${this.product.name} agregado a la lista de deseos`);
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  getStars(rating: number): boolean[] {
    const stars: boolean[] = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Add full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(true);
    }

    // Add half star if needed
    if (hasHalfStar) {
      stars.push(true);
    }

    // Fill remaining with empty stars up to 5
    while (stars.length < 5) {
      stars.push(false);
    }

    return stars;
  }

  viewProduct(productId: string): void {
    this.router.navigate(['/product', productId]);
  }

  goBack(): void {
    // Navegar al home con parámetro para mostrar productos
    this.router.navigate(['/'], { queryParams: { showProducts: 'true' } });
  }
}
