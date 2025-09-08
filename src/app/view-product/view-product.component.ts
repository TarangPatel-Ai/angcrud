import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Product {
  id: number;
  name: string;
  orderdate: string;
  ordertime: string;
}

@Component({
  selector: 'app-view-product',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './view-product.component.html',
  styleUrls: ['./view-product.component.css']
})
export class ViewProductComponent implements OnInit {
  products: Product[] = [];
  message: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts() {
    this.http.get<Product[]>('http://localhost:3000/getProducts').subscribe(
      (response) => {
        this.products = response;
      },
      (error) => {
        console.error('Error fetching products', error);
      }
    );
  }

  deleteProduct(id: number) {
    this.http.delete(`http://localhost:3000/deleteProduct/${id}`).subscribe(
      (response: any) => {
        this.message = response.message;
        this.fetchProducts();
      },
      (error) => {
        console.error('Error deleting product', error);
      }
    );
  }
}