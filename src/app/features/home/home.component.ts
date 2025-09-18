import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FiltersComponent } from '../../shared/filters/filters.component';
import { ProductsComponent } from '../products/products.component';
import { gsap } from 'gsap';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FiltersComponent, ProductsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, AfterViewInit {

  showProducts: boolean = false;

  carrouselItems = [
    {
      text: "FIND THE RIGHT PARTS FOR YOUR VEHICLE",
      image: "assets/images/rotor-caliper.png"
    },
    {
      text: "QUALITY PARTS AT COMPETITIVE PRICES", 
      image: "assets/images/carrousel/quality-parts.jpg"
    },
    {
      text: "EXPERT ADVICE AND SUPPORT",
      image: "assets/images/carrousel/expert-support.jpg"
    },
  ];

  activeCarrouselItem = this.carrouselItems[0];

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    // Inicializar estados para animaciones
    this.initializeAnimations();
  }

  ngAfterViewInit() {
    // Ejecutar animaciones después de que la vista esté lista
    this.animateOnLoad();
  }

  private initializeAnimations() {
    // Configurar estados iniciales para elementos que se van a animar
    gsap.set('.carrousel-item h1', { opacity: 0, y: 50 });
    gsap.set('.carrousel-hero img', { opacity: 0, scale: 0.8 });
    gsap.set('.green-neon', { opacity: 0, x: -20 });
  }

  private animateOnLoad() {
    // Timeline principal para la carga de la página
    const tl = gsap.timeline();

    // Animar el green neon
    tl.to('.green-neon', {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power2.out'
    })
    // Animar el título del carrousel
    .to('.carrousel-item h1', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out'
    }, '-=0.4')
    // Animar la imagen del carrousel
    .to('.carrousel-hero img', {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: 'back.out(1.7)'
    }, '-=0.6');
  }

  onSearch() {
    // Cambiar el estado inmediatamente
    this.showProducts = true;
    
    // Timeline para coordinar todas las animaciones de transición
    const transitionTimeline = gsap.timeline();

    // Primero animar la salida del carrousel y green neon
    transitionTimeline.to('.carrousel', {
      opacity: 0,
      y: -30,
      duration: 0.4,
      ease: 'power2.in'
    })
    .to('.green-neon', {
      opacity: 0,
      x: -30,
      duration: 0.3,
      ease: 'power2.in'
    }, '-=0.2')
    // Animar el movimiento suave de los filtros hacia arriba
    .to('app-filters', {
      y: -100,
      duration: 0.6,
      ease: 'power2.inOut'
    }, '-=0.1')
    // Pequeña pausa para que Angular detecte el cambio de estado
    .to({}, { duration: 0.1 })
    // Animar la entrada de la sección de productos
    .fromTo('.products-section', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: 'power2.out'
      }
    );
  }
}
