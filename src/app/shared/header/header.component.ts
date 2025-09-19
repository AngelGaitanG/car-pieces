import { Component, OnInit, AfterViewInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { gsap } from 'gsap';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, AfterViewInit {
  isUserMenuOpen = false;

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
