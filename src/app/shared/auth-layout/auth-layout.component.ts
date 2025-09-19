import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { gsap } from 'gsap';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss'
})
export class AuthLayoutComponent implements OnInit, AfterViewInit {

  ngOnInit() {
    this.initializeAnimations();
  }

  ngAfterViewInit() {
    this.animateOnLoad();
  }

  private initializeAnimations() {
    // Configurar estados iniciales para animaciones
    gsap.set('.auth-container', { opacity: 0, y: 50, scale: 0.9 });
    gsap.set('.auth-background', { opacity: 0 });
    gsap.set('.logo-auth', { opacity: 0, x: -30 });
  }

  private animateOnLoad() {
    // Timeline para animar la entrada del layout de autenticación
    const tl = gsap.timeline();

    // Animar el fondo
    tl.to('.auth-background', {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    })
    // Animar el logo
    .to('.logo-auth', {
      opacity: 1,
      x: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.4')
    // Animar el contenedor principal
    .to('.auth-container', {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: 'back.out(1.7)'
    }, '-=0.3');
  }
}