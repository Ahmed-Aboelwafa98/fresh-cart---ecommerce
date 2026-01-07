import { Component, Input } from '@angular/core';
import { Category } from '../../models/category.interface';
import { RouterLink } from '@angular/router';
import { Brand } from '../../../products/models/product';

@Component({
  selector: 'app-category-title',
  imports: [RouterLink],
  templateUrl: './category-title.component.html',
  styleUrl: './category-title.component.scss'
})
export class CategoryTitleComponent {
  @Input() category: Category = {} as Category
  @Input() brand: Brand = {} as Brand
}
