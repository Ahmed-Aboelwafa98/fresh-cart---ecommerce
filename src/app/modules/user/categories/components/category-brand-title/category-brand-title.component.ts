import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category-brand-title',
  imports: [RouterLink],
  templateUrl: './category-brand-title.component.html',
  styleUrl: './category-brand-title.component.scss'
})
export class CategoryBrandTitleComponent {
  @Input() type!: string
  @Input() title!: string
}
