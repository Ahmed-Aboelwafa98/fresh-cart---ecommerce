import { Component, inject, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { ProductCardComponent } from "../../components/product-card/product-card.component";
import { Product } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { Daum } from '../../../wishlist/models/wishlist.interface';
import { TitleComponent } from "../../../../../shared/components/title/title.component";
import { NgxPaginationModule } from 'ngx-pagination';
import { SpinnerComponent } from "../../../../../shared/components/spinner/spinner.component";

@Component({
  selector: 'app-products',
  imports: [ProductCardComponent, TitleComponent, NgxPaginationModule, SpinnerComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  products: Product[] = []
  productWishlistId: string[] = []

  pageSize!: number
  p!: number
  total!: number

  private readonly productsService = inject(ProductsService)
  private readonly cartService = inject(CartService)
  private readonly wishlistService = inject(WishlistService)
  private readonly toastr = inject(ToastrService)

  ngOnInit(): void {
    this.getAllProducts()
    this.getAllWishlist()
  }

  getAllProducts(pageNumber: number = 1) {
    this.productsService.getAllProducts(pageNumber).subscribe({
      next: (res) => {
        this.products = res.data
        this.pageSize = res.metadata.limit
        this.p = res.metadata.currentPage
        this.total = res.results
      }
    })
  }

  addToCart(id: string) {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        console.log(res)
        if (res.status == 'success') {
          // this.cartService.cartCounter = res.data.numOfCartItems
          this.cartService.cartCounter.next(res.numOfCartItems)
          this.toastr.success(res.message);
        }
      }
    })
  }

  addToWishlist(id: string) {
    this.wishlistService.addProductToWishlist(id).subscribe({
      next: (res) => {
        if (res.status == 'success') {
          // this.wishlistService.wishlistCounter = res.count
          this.wishlistService.wishlistCounter.next(res.data.length)
          this.toastr.success(res.message)
          this.getAllWishlist()
        }
      }
    })
  }

  removeFromWishlist(id: string) {
    this.wishlistService.removeProductFromWishList(id).subscribe({
      next: (res) => {
        if (res.status == 'success') {
          this.toastr.warning(res.message)
          this.getAllWishlist()
        }
      }
    })
  }

  changeWishlist(id: string) {
    this.productWishlistId.includes(id) ? this.removeFromWishlist(id) : this.addToWishlist(id)
  }

  getAllWishlist() {
    this.wishlistService.getLoggedUserWishList().subscribe({
      next: (res) => {
        this.productWishlistId = res.data.map((product: Daum) => product._id)
      }
    })
  }
}
