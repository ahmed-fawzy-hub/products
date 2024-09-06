import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from './models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Product 1',
      price: 20,
      imageUrl: 'path/to/image1.jpg',
      rating: 4,
      stock: 10,
      description: 'Description for Product 1',
      category: 'Category 1',
      brand: 'Brand 1',
    },
    {
      id: 2,
      name: 'Product 2',
      price: 25,
      imageUrl: 'path/to/image2.jpg',
      rating: 5,
      stock: 0,
      description: 'Description for Product 2',
      category: 'Category 2',
      brand: 'Brand 2',
    },
    // Add more products as needed
  ];

  constructor() {}

  // Get all products
  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  // Get a single product by ID
  getProduct(id: number): Observable<Product | undefined> {
    const product = this.products.find(product => product.id === id);
    return of(product);
  }

  // Add a new product
  addProduct(product: Product): void {
    this.products.push(product);
  }

  // Update a product by ID
  updateProduct(id: number, updatedProduct: Product): void {
    const productIndex = this.products.findIndex(product => product.id === id);
    if (productIndex !== -1) {
      this.products[productIndex] = updatedProduct;
    }
  }

  // Delete a product by ID
  deleteProduct(id: number): void {
    this.products = this.products.filter(product => product.id !== id);
  }
}

