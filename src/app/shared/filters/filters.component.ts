import { Component, Output, EventEmitter, OnInit, AfterViewInit } from '@angular/core';
import { CustomSelectComponent, SelectOption } from '../custom-select/custom-select.component';
import { gsap } from 'gsap';

export interface FilterCriteria {
  year?: string;
  make?: string;
  model?: string;
  engine?: string;
  category?: string;
}

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [CustomSelectComponent],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss'
})
export class FiltersComponent implements OnInit, AfterViewInit {
  @Output() searchClicked = new EventEmitter<void>();
  @Output() filtersChanged = new EventEmitter<FilterCriteria>();


  year: SelectOption[] = [
    { value: 'now', label: 'Año actual' },
    { value: '2024', label: '2024' },
    { value: '2023', label: '2022' },
    { value: '2022', label: '2022' },
    { value: '2021', label: '2021' }
  ];

  make: SelectOption[] = [
    { value: 'toyota', label: 'Toyota' },
    { value: 'honda', label: 'Honda' },
    { value: 'ford', label: 'Ford' },
    { value: 'chevrolet', label: 'Chevrolet' },
    { value: 'volkswagen', label: 'Volkswagen' }
  ];

  model: SelectOption[] = [
    { value: 'camry', label: 'Camry' },
    { value: 'civic', label: 'Civic' },
    { value: 'f150', label: 'F-150' },
    { value: 'silverado', label: 'Silverado' },
    { value: 'golf', label: 'Golf' }
  ];

  engine: SelectOption[] = [
    { value: '2.0L', label: '2.0L 4-Cylinder' },
    { value: '2.5L', label: '2.5L 4-Cylinder' },
    { value: '3.5L', label: '3.5L V6' },
    { value: '5.0L', label: '5.0L V8' },
    { value: '6.2L', label: '6.2L V8' }
  ];

  selectedCategory: string = 'all';
  selectedYear: string = '';
  selectedMake: string = '';
  selectedModel: string = '';
  selectedEngine: string = ''; 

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
    gsap.set('.filters-container', { opacity: 0, y: 30 });
    gsap.set('app-custom-select', { opacity: 0, x: -20 });
    gsap.set('.search-button', { opacity: 0, scale: 0.8 });
  }

  private animateOnLoad() {
    // Timeline para animar la entrada de los filtros
    const tl = gsap.timeline({ delay: 0.5 }); // Delay para que aparezcan después del carrousel

    // Animar el contenedor principal
    tl.to('.filters-container', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out'
    })
    // Animar los selects uno por uno
    .to('app-custom-select', {
      opacity: 1,
      x: 0,
      duration: 0.4,
      stagger: 0.1,
      ease: 'power2.out'
    }, '-=0.3')
    // Animar el botón de búsqueda
    .to('.search-button', {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      ease: 'back.out(1.7)'
    }, '-=0.2');
  }

  onCategoryChange(value: string) {
    this.selectedCategory = value;
    this.emitFilters();
  }

  onYearChange(value: string) {
    this.selectedYear = value;
    this.emitFilters();
  }

  onMakeChange(value: string) {
    this.selectedMake = value;
    // Reset model when make changes
    this.selectedModel = '';
    this.emitFilters();
  }

  onModelChange(value: string) {
    this.selectedModel = value;
    this.emitFilters();
  }

  onEngineChange(value: string) {
    this.selectedEngine = value;
    this.emitFilters();
  }

  private emitFilters() {
    const filters: FilterCriteria = {
      year: this.selectedYear || undefined,
      make: this.selectedMake || undefined,
      model: this.selectedModel || undefined,
      engine: this.selectedEngine || undefined,
      category: this.selectedCategory !== 'all' ? this.selectedCategory : undefined
    };
    this.filtersChanged.emit(filters);
  }

  onSearchClick() {
    this.searchClicked.emit();
    this.emitFilters();
  }

  clearFilters() {
    this.selectedYear = '';
    this.selectedMake = '';
    this.selectedModel = '';
    this.selectedEngine = '';
    this.selectedCategory = 'all';
    this.emitFilters();
  }
}
