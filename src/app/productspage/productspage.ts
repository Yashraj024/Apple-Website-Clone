import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../core/navbar/navbar';
import { Card } from '../core/card/card';

@Component({
  selector: 'app-productspage',
  imports: [Navbar, CommonModule, Card],
  templateUrl: './productspage.html',
  styleUrl: './productspage.css',
})
export class Productspage {
  loading = true;
  categories = ['All', 'Mac', 'iPhone', 'iPad', 'Watch'];
  selectedCategory = 'All';
products = [
  { name: 'MacBook Air M3', category: 'Mac', price: 1200, discount: 100, image: 'm3.jpg', featured: true },
  { name: 'MacBook Pro 14"', category: 'Mac', price: 2500, discount: 200, image: 'pro14.jpg' },
  { name: 'MacBook Pro 16"', category: 'Mac', price: 3000, image: 'pro16.jpg', featured: true },
  { name: 'iPhone 15 Pro', category: 'iPhone', price: 999, discount: 50, image: 'iphone15.jpg' },
  { name: 'iPhone 15 Pro Max', category: 'iPhone', price: 1199, image: 'iphone15max.jpg', featured: true },
  { name: 'iPhone 15', category: 'iPhone', price: 799, image: 'iphone15base.jpg' },
  { name: 'iPad Pro 12.9"', category: 'iPad', price: 1099, discount: 100, image: 'ipad.jpg', featured: true },
  { name: 'iPad Pro 11"', category: 'iPad', price: 899, discount: 50, image: 'ipadpro.jpg' },
  { name: 'iPad Air', category: 'iPad', price: 599, image: 'ipadproair.jpg' },
  { name: 'Apple Watch Ultra', category: 'Watch', price: 799, image: 'watch.jpg', featured: true },
  { name: 'Apple Watch Series 9', category: 'Watch', price: 499, discount: 50, image: 'watch2.jpg' },
  { name: 'Apple Watch SE', category: 'Watch', price: 299, image: 'watch3.jpg' },
  { name: 'AirPods Pro 2', category: 'Accessories', price: 249, discount: 20, image: 'ipod.jpg', featured: true },
  { name: 'AirPods 3', category: 'Accessories', price: 179, image: 'ipod2.jpg' },
  { name: 'Magic Keyboard', category: 'Accessories', price: 149, image: 'keyboard.jpg' },
  { name: 'Magic Mouse', category: 'Accessories', price: 99, image: 'mouse.jpg' },
  { name: 'iMac 24"', category: 'Mac', price: 1299, image: 'imac.jpg' },
  { name: 'Mac Studio', category: 'Mac', price: 1999, discount: 150, image: 'studio.jpg', featured: true },
];

  get filteredProducts() {
    return this.selectedCategory === 'All'
      ? this.products
      : this.products.filter((p) => p.category === this.selectedCategory);
  }
  constructor() {
    setTimeout(() => {
      this.loading = false;
    }, 100);
  }
}
