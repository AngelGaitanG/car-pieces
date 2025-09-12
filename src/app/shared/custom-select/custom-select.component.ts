import { Component, Input, Output, EventEmitter, HostListener, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SelectOption {
  value: any;
  label: string;
}

@Component({
  selector: 'app-custom-select',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './custom-select.component.html',
  styleUrl: './custom-select.component.scss'
})
export class CustomSelectComponent {
  @Input() options: SelectOption[] = [];
  @Input() placeholder: string = 'Seleccionar';
  @Input() selectedValue: any = null;
  @Output() selectionChange = new EventEmitter<any>();

  @ViewChild('selectContainer', { static: false }) selectContainer!: ElementRef;
  @ViewChild('optionsContainer', { static: false }) optionsContainer!: ElementRef;

  isOpen: boolean = false;
  selectedOption: SelectOption | null = null;
  dropdownDirection: 'down' | 'up' = 'down';

  ngOnInit() {
    if (this.selectedValue) {
      this.selectedOption = this.options.find(option => option.value === this.selectedValue) || null;
    }
  }

  toggleDropdown() {
    if (!this.isOpen) {
      this.calculateDropdownDirection();
    }
    this.isOpen = !this.isOpen;
  }

  private calculateDropdownDirection() {
    if (!this.selectContainer) return;

    const selectRect = this.selectContainer.nativeElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const dropdownHeight = Math.min(200, this.options.length * 40); // Altura estimada del dropdown
    
    const spaceBelow = viewportHeight - selectRect.bottom;
    const spaceAbove = selectRect.top;
    
    // Si hay más espacio arriba que abajo y no cabe abajo, abrir hacia arriba
    if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
      this.dropdownDirection = 'up';
    } else {
      this.dropdownDirection = 'down';
    }
  }

  selectOption(option: SelectOption) {
    this.selectedOption = option;
    this.selectedValue = option.value;
    this.selectionChange.emit(option.value);
    this.isOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const element = event.target as HTMLElement;
    if (!element.closest('app-custom-select')) {
      this.isOpen = false;
    }
  }

  @HostListener('window:resize')
  onWindowResize() {
    if (this.isOpen) {
      this.calculateDropdownDirection();
    }
  }
}
