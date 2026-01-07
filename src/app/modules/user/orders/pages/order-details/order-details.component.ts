import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order.interface';
import { Token } from '../../../../auth/models/token.interface';
import { AuthService } from '../../../../auth/services/auth.service';
import { OrderDetailsTitleComponent } from "../../components/order-details-title/order-details-title.component";
import { OrderItemComponent } from "../../components/order-item/order-item.component";
import { OrderDetailsItemComponent } from "../../components/order-details-item/order-details-item.component";
import { SpinnerComponent } from "../../../../../shared/components/spinner/spinner.component";

@Component({
  selector: 'app-order-details',
  imports: [OrderDetailsTitleComponent, OrderItemComponent, OrderDetailsItemComponent, SpinnerComponent],
  templateUrl: './order-details.component.html',
  styleUrl: './order-details.component.scss'
})
export class OrderDetailsComponent implements OnInit {

  id: any;
  order: Order = {} as Order
  user: Token = {} as Token
  isLoading: boolean = false

  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly orderService = inject(OrderService)
  private readonly authService = inject(AuthService)


  ngOnInit(): void {
    this.user = this.authService.decodeToken()!
    this.getId()

  }

  getId() {
    this.activatedRoute.paramMap.subscribe({
      next: (value) => {
        this.id = value.get('id')
        if (this.id) {
          this.getSpecificUserOrder()
        }
      }
    })
  }

  getSpecificUserOrder() {
    this.orderService.getUserOrder(this.user.id).subscribe({
      next: (res) => {
        this.order = res.find((o: any) => o.id == this.id)
        this.isLoading = true
      }
    })
  }


}
