import { Component, Output, EventEmitter } from '@angular/core';
import { CustomSelectComponent, SelectOption } from '../custom-select/custom-select.component';

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [CustomSelectComponent],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss'
})
export class FiltersComponent {
  @Output() searchClicked = new EventEmitter<void>();

  categories: SelectOption[] = [
    { value: 'all', label: 'Todas' },
    { value: 'engine', label: 'Motor' },
    { value: 'brakes', label: 'Frenos' },
    { value: 'suspension', label: 'Suspensión' },
    { value: 'electrical', label: 'Eléctrico' }
  ];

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
  selectedYear: string = 'now'; 

  onCategoryChange(value: string) {
    this.selectedCategory = value;
    console.log('Categoría seleccionada:', value);
  }

  onYearChange(value: string) {
    this.selectedYear = value;
    console.log('Año seleccionada:', value);  
  }

  onSearchClick() {
    this.searchClicked.emit();
  }
}
