import { Component, Input } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../product.service';
import { ProductCardComponent } from "../product-card/product-card.component";

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css'
})
export class ProductsListComponent {
  products: Array<Type> = [];
  product:any = [];
  @Input() id?: string;
  faSolidStar=faSolidStar;

  ngOnInit() {
    this.products = productData;
    this.product = this.products.find(product => product.id === Number(this.id));
    if (this.product) {
      console.log(this.product);
    } else {
      console.error('Product not found');
    }
    
  }
  getFlooredRating(rating: number): number[] {
    return new Array(Math.round(rating));
  }
}

