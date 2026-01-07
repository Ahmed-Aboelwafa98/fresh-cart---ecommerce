import { Component, Input } from '@angular/core';
import { Order } from '../../models/order.interface';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-item',
  imports: [DatePipe, RouterLink],
  templateUrl: './order-item.component.html',
  styleUrl: './order-item.component.scss'
})
export class OrderItemComponent {
  @Input() order: Order = {} as Order
  @Input() index: number = 0
  @Input() isAllOrders!: boolean
}
