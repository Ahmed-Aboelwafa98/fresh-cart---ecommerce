import { Component, Input } from '@angular/core';
import { Category } from '../../models/category.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category-item',
  imports: [RouterLink],
  templateUrl: './category-item.component.html',
  styleUrl: './category-item.component.scss'
})
export class CategoryItemComponent {
  @Input() category: Category = {} as Category
}
