import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, input, Output, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  @Input() product: Product | null = null;
  @Output() formSubmit = new EventEmitter<Product>();
  @Output() cancel = new EventEmitter<void> ();

  productForm: FormGroup;

  constructor(private fb : FormBuilder){
    this.productForm = this.fb.group({
      name: [''],
      price: [''],
      description: ['']
    });
  }

  ngOnInit(){
    this.productForm.patchValue({
      name: this.product?.name || '',
      price: this.product?.price || '',
      description: this.product?.description || ''
    });
  }

  onSubmit(){
    if(this.productForm.valid){
      const value = {...this.productForm.value};
      if(this.product?.id) value.id = this.product.id;
      this.formSubmit.emit(value);
      this.productForm.reset();
    }
  }
  onCancel(){
    this.cancel.emit();
  }
}
