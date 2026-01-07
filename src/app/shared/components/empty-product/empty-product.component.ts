import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty-product',
  imports: [RouterLink],
  templateUrl: './empty-product.component.html',
  styleUrl: './empty-product.component.scss'
})
export class EmptyProductComponent {
  @Input() name: string = ''
  @Input() type: string = ''
}
