import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../models/product.model';
import { Router, RouterLink } from '@angular/router';
import { NgClass, NgFor } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar as faSolidStarfaSolidStar } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [FontAwesomeModule, NgFor, NgClass, ProductCardComponent,RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input() productItem :any;
  faSolidStar = faSolidStar;
  product: any;
  details: any;
  getFlooredRating(rating: number): number[] {
    return new Array(Math.round(rating));
  }
  
  
}