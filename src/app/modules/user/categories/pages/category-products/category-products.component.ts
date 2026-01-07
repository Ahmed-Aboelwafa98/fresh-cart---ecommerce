import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../cart/services/cart.service';
import { CategorySliderComponent } from "../../../home/components/category-slider/category-slider.component";
import { ProductCardComponent } from "../../../products/components/product-card/product-card.component";
import { Product } from '../../../products/models/product';
import { ProductsService } from '../../../products/services/products.service';
import { Daum } from '../../../wishlist/models/wishlist.interface';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { CategoryTitleComponent } from "../../components/category-title/category-title.component";
import { Category } from '../../models/category.interface';
import { CategoryService } from '../../services/category.service';
import { EmptyProductComponent } from "../../../../../shared/components/empty-product/empty-product.component";
import { SpinnerComponent } from "../../../../../shared/components/spinner/spinner.component";

@Component({
  selector: 'app-category-products',
  imports: [ProductCardComponent, CategorySliderComponent, CategoryTitleComponent, EmptyProductComponent, SpinnerComponent],
  templateUrl: './category-products.component.html',
  styleUrl: './category-products.component.scss'
})
export class CategoryProductsComponent implements OnInit {
  id: any;
  products: Product[] = [];
  category: Category = {} as Category;
  productWishlistId: string[] = []
  isLoading: boolean = false

  private readonly productsService = inject(ProductsService)
  private readonly categoryService = inject(CategoryService)
  private readonly wishlistService = inject(WishlistService)
  private readonly cartService = inject(CartService)
  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly toastr = inject(ToastrService)

  ngOnInit(): void {
    this.getId()
    this.getAllWishlist()
  }

  getId() {
    this.activatedRoute.paramMap.subscribe({
      next: (value) => {
        this.id = value.get('id')
        if (this.id) {
          this.loadProductsByCategoryId()
          this.loadCategory()
        }
      }
    })
  }

  loadProductsByCategoryId() {
    this.productsService.getProductByCategoryId(this.id).subscribe({
      next: (res) => {
        this.products = res.data
        this.isLoading = true
      }
    })
  }

  loadCategory() {
    this.categoryService.getSpecificCategory(this.id).subscribe({
      next: (res) => {
        this.category = res.data
      }
    })
  }

  getAllWishlist() {
    this.wishlistService.getLoggedUserWishList().subscribe({
      next: (res) => {
        this.productWishlistId = res.data.map((product: Daum) => product._id)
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
}
