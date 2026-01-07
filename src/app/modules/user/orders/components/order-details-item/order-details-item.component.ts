import { Component, Input } from '@angular/core';
import { Order } from '../../models/order.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-order-details-item',
  imports: [DatePipe],
  templateUrl: './order-details-item.component.html',
  styleUrl: './order-details-item.component.scss'
})
export class OrderDetailsItemComponent {
  @Input() order: Order = {} as Order
}
