import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FiltersComponent } from '../../shared/filters/filters.component';
import { ProductsComponent } from '../products/products.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FiltersComponent, ProductsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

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

  onSearch() {
    this.showProducts = true;
  }
}
