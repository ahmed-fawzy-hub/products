import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from "../product-card/product-card.component";
import { Type } from '../type';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [FormsModule, ProductCardComponent],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css'
})
export class ProductAddComponent {
  products: Array<Type> = [];

  
  ngOnInit() {
    this.products = productData;
    
  }
}
