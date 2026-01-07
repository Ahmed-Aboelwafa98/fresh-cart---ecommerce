import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../../products/services/products.service';
import { BrandsService } from '../../services/brands.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { CartService } from '../../../cart/services/cart.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Brand, Product } from '../../../products/models/product';
import { Daum } from '../../../wishlist/models/wishlist.interface';
import { ProductCardComponent } from "../../../products/components/product-card/product-card.component";
import { CategoryTitleComponent } from "../../../categories/components/category-title/category-title.component";
import { BrandSliderComponent } from "../../../home/components/brand-slider/brand-slider.component";
import { EmptyProductComponent } from "../../../../../shared/components/empty-product/empty-product.component";
import { SpinnerComponent } from "../../../../../shared/components/spinner/spinner.component";

@Component({
  selector: 'app-brand-products',
  imports: [ProductCardComponent, CategoryTitleComponent, BrandSliderComponent, EmptyProductComponent, SpinnerComponent],
  templateUrl: './brand-products.component.html',
  styleUrl: './brand-products.component.scss'
})
export class BrandProductsComponent implements OnInit {

  id: any;
  products: Product[] = [];
  brand: Brand = {} as Brand;
  productWishlistId: string[] = []
  isLoading: boolean = false

  private readonly productsService = inject(ProductsService)
  private readonly brandsService = inject(BrandsService)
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
          this.loadProductsByBrandId()
          this.loadBrand()
        }
      }
    })
  }

  loadProductsByBrandId() {
    this.productsService.getProductByBrandId(this.id).subscribe({
      next: (res) => {
        this.products = res.data
        this.isLoading = true
      }
    })
  }

  loadBrand() {
    this.brandsService.getSpecificBrand(this.id).subscribe({
      next: (res) => {
        this.brand = res.data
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
