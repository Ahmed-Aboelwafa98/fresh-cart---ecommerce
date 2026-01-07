import { Component, inject, OnInit } from '@angular/core';
import { Token } from '../../../../auth/models/token.interface';
import { AuthService } from '../../../../auth/services/auth.service';
import { Order } from '../../models/order.interface';
import { OrderService } from '../../services/order.service';
import { OrderItemComponent } from "../../components/order-item/order-item.component";
import { SpinnerComponent } from "../../../../../shared/components/spinner/spinner.component";
import { EmptyOrdersComponent } from "../../components/empty-orders/empty-orders.component";

@Component({
  selector: 'app-all-orders',
  imports: [OrderItemComponent, SpinnerComponent, EmptyOrdersComponent],
  templateUrl: './all-orders.component.html',
  styleUrl: './all-orders.component.scss'
})
export class AllOrdersComponent implements OnInit {

  user: Token = {} as Token
  orders: Order[] = []     // orders: Order = {} as Order
  isRes: boolean = false

  private readonly authService = inject(AuthService)
  private readonly orderService = inject(OrderService)

  ngOnInit(): void {
    this.user = this.authService.decodeToken()!
    this.getAllUserOrders()
  }


  getAllUserOrders() {
    this.orderService.getUserOrder(this.user.id).subscribe({
      next: (res) => {
        this.orders = res
        this.isRes = true
      }
    })
  }

}
