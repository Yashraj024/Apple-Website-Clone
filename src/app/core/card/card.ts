import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class Card {
  @Input() product: any;
  @Input() currency: string = 'USD';
  get discountedPrice(): number {
    return this.product.price - (this.product.discount || 0);
  }
  onBuy() {
    alert(`🛒 You selected: ${this.product.name}`);
  }

}
