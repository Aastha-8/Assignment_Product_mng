import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductList } from './products/product-list/product-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductList, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'Product App!';
}
