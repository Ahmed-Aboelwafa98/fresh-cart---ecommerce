import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Wishlist } from '../../models/wishlist.interface';

@Component({
  selector: 'app-wishlist-title',
  imports: [RouterLink],
  templateUrl: './wishlist-title.component.html',
  styleUrl: './wishlist-title.component.scss'
})
export class WishlistTitleComponent {
  @Input() wishlistDetails: Wishlist = {} as Wishlist
}
