import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { response } from 'express';


@Component({
  selector: 'app-add-product',
  standalone: true, // Ensure standalone is true
  imports: [FormsModule], // Add FormsModule to imports
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent implements OnInit {
  id:number=0;
  name:string='';
  orderdate:string='';
  ordertime:string=''
  message:string=''
  constructor(private http:HttpClient) { }
  addProduct(){
    const product={
      id:this.id,
      name:this.name,
      orderdate:this.orderdate,
      ordertime:this.ordertime
    };
    this.http.post('http://localhost:3000/addProduct',product)
    .subscribe((response:any)=>{this.message=response.message},
    (error)=>{console.error('error in adding the product',error);});


  }
  ngOnInit(): void {
  }


}
