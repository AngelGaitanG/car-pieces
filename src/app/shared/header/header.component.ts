import { Component, OnInit, AfterViewInit, OnDestroy, HostListener, ElementRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { gsap } from 'gsap';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, AfterViewInit, OnDestroy {
  isUserMenuOpen = false;
  isScrolled = false;

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    // Configurar estados iniciales para animaciones
    this.initializeAnimations();
    
    // Configurar scroll listener con múltiples enfoques
    this.setupScrollListener();
  }

  ngOnDestroy() {
    // Cleanup listeners
    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
      document.removeEventListener('scroll', this.scrollHandler);
    }
  }

  private scrollHandler = () => {
    this.handleScroll();
  };

  private setupScrollListener() {
    // Múltiples enfoques para capturar el scroll
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    document.addEventListener('scroll', this.scrollHandler, { passive: true });
    
    // También usar requestAnimationFrame para monitorear continuamente
    const checkScroll = () => {
      this.handleScroll();
      requestAnimationFrame(checkScroll);
    };
    requestAnimationFrame(checkScroll);
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    console.log('HostListener scroll triggered');
    this.handleScroll();
  }

  private handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const shouldBeScrolled = scrollTop > 50;
    
    // Solo log cuando cambia el estado
    if (shouldBeScrolled !== this.isScrolled) {
      console.log('Scroll state change - Position:', scrollTop, 'Should be scrolled:', shouldBeScrolled);
      this.isScrolled = shouldBeScrolled;
      this.updateHeaderStyle();
    }
  }

  private updateHeaderStyle() {
    const headerWrapper = document.querySelector('header') as HTMLElement;
    
    if (headerWrapper) {
      if (this.isScrolled) {
        headerWrapper.classList.add('scrolled');
        // Forzar estilos directamente como backup
        headerWrapper.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        headerWrapper.style.backdropFilter = 'blur(10px)';
        (headerWrapper.style as any)['-webkit-backdrop-filter'] = 'blur(10px)';
        headerWrapper.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
      } else {
        headerWrapper.classList.remove('scrolled');
        // Remover estilos inline
        headerWrapper.style.backgroundColor = 'transparent';
        headerWrapper.style.backdropFilter = 'blur(0px)';
        (headerWrapper.style as any)['-webkit-backdrop-filter'] = 'blur(0px)';
        headerWrapper.style.boxShadow = 'none';
      }
      console.log('Header updated - scrolled:', this.isScrolled);
    }
  }

  ngAfterViewInit() {
    // Ejecutar animaciones después de que la vista esté lista
    this.animateOnLoad();
  }

  private initializeAnimations() {
    // Configurar estados iniciales para elementos que se van a animar
    gsap.set('.logo', { opacity: 0, x: -30 });
    gsap.set('.menu i', { opacity: 0, y: -20, scale: 0.8 });
  }

  private animateOnLoad() {
    // Timeline para animar la entrada del header
    const tl = gsap.timeline();

    // Animar el logo
    tl.to('.logo', {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: 'power2.out'
    })
    // Animar los iconos del menú con stagger
    .to('.menu i', {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: 'back.out(1.7)'
    }, '-=0.4');
  }

  onIconHover(event: MouseEvent, isHover: boolean) {
    const icon = event.currentTarget as HTMLElement;
    gsap.to(icon, {
      scale: isHover ? 1.2 : 1,
      rotation: isHover ? 5 : 0,
      duration: 0.3,
      ease: 'power2.out'
    });
  }

  toggleUserMenu() {
    this.isUserMenuOpen = !this.isUserMenuOpen;
    console.log('FUNCIONA')
  }

  closeUserMenu() {
    this.isUserMenuOpen = false;
  }
}
