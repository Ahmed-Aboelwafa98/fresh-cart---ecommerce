import { Component, Input } from '@angular/core';
import { Token } from '../../../../auth/models/token.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-details-title',
  imports: [RouterLink],
  templateUrl: './order-details-title.component.html',
  styleUrl: './order-details-title.component.scss'
})
export class OrderDetailsTitleComponent {
  @Input() user: Token = {} as Token

}
