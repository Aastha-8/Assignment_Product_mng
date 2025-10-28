import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ProductForm } from '../product-form/product-form';
import { Product } from '../product.model';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductForm],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products: Product[] = [];
  selectedProduct: Product | null = null;
  showForm = false;

  constructor(private productService: ProductService){}

  ngOnInit(){
    this.productService.getProducts().subscribe(data=>(this.products=data));
  }

  onAddNew(){
    this.selectedProduct=null;
    this.showForm=true;
  }

  onEdit(product: Product){
    this.selectedProduct = product;
    this.showForm = true;
  }
  onFormSubmit(product: Product){
    if(product.id){
      this.productService.updateProducts(product);
    } else{
      this.productService.addProducts(product);
    }
    this.showForm=false;
  }
  onDelete(id: number){
    this.productService.deleteProduct(id);
  }
  onCancelForm(){
    this.showForm = false;
  }
}
