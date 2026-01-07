import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/cart.interface';

@Component({
  selector: 'app-cart-item',
  imports: [],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss'
})
export class CartItemComponent {
  @Input() product: Product = {} as Product
  @Output() removeItem: EventEmitter<string> = new EventEmitter<string>()
  @Output() changeCount: EventEmitter<{ id: string, count: number }> = new EventEmitter<{ id: string, count: number }>()

  onRemoveItem() {
    this.removeItem.emit(this.product.product._id)
  }

  onChangeCount(count: number) {
    this.changeCount.emit({ id: this.product.product._id, count })
  }
}
