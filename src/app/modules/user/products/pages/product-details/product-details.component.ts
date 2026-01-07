import { NgClass } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CarouselModule, OwlOptions } from "ngx-owl-carousel-o";
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../cart/services/cart.service';
import { Daum } from '../../../wishlist/models/wishlist.interface';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { ProductCardComponent } from "../../components/product-card/product-card.component";
import { ProductsService } from '../../services/products.service';
import { Product } from './../../models/product';
import { SpinnerComponent } from "../../../../../shared/components/spinner/spinner.component";


@Component({
  selector: 'app-product-details',
  imports: [NgClass, CarouselModule, ProductCardComponent, SpinnerComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
  id: any;
  product: Product = {} as Product;
  relatedProductsCategory: Daum[] = []
  allProducts: Daum[] = []
  displayImage?: string;
  count: number = 1;
  errorMessage: string = '';
  errorTimeout?: ReturnType<typeof setTimeout>;
  isLoading: boolean = false
  productWishlistId: string[] = []

  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly productsService = inject(ProductsService)
  private readonly cartService = inject(CartService)
  private readonly wishlistService = inject(WishlistService)
  private readonly toaster = inject(ToastrService)

  ngOnInit(): void {
    this.getId()
    this.getAllWishlist()
    this.getAllProducts()

  }

  getId() {
    this.activatedRoute.paramMap.subscribe({
      next: (value) => {
        this.id = value.get('id')
        if (this.id) {
          this.getProductById()
        }
      }
    })
  }

  getProductById() {
    this.productsService.getProductById(this.id).subscribe({
      next: (res) => {
        this.product = res.data
        this.isLoading = true
        if (this.product) {
          this.displayImage = this.product.imageCover
          this.getRelatedCategoryProducts()
        }
      }
    })
  }

  getAllProducts() {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        this.allProducts = res.data
      }
    })
  }


  changeImageCover(imgUrl: string) {
    this.displayImage = imgUrl;
  }

  increaseCount(quantity: number) {
    if (this.count < 10 && this.count < quantity) {
      ++this.count
      this.errorMessage = ''
    } else {
      this.showError(`You cannot buy more than ${this.count} items`)
    }
  }

  decreaseCount() {
    if (this.count > 1) {
      --this.count
      this.errorMessage = ''
    } else {
      this.showError('You must buy at least 1 item')
    }
  }

  updateQuantity(id: string, count: number) {
    this.cartService.updateQuantity(id, count).subscribe()
  }

  showError(message: string) {
    this.errorMessage = message;

    if (this.errorTimeout) {
      clearTimeout(this.errorTimeout);
    }

    this.errorTimeout = setTimeout(() => {
      this.errorMessage = '';
    }, 5000);
  }

  addToCart(id: string) {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        if (res.status == 'success') {
          this.toaster.success(res.message)
          this.updateQuantity(id, this.count)
        }
      }
    })
  }

  addToWishlist(id: string) {
    this.wishlistService.addProductToWishlist(id).subscribe({
      next: (res) => {
        if (res.status == 'success') {
          this.toaster.success(res.message)
          this.getAllWishlist()
        }
      }
    })
  }

  removeFromWishlist(id: string) {
    this.wishlistService.removeProductFromWishList(id).subscribe({
      next: (res) => {
        if (res.status == 'success') {
          this.toaster.warning(res.message)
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

  getRelatedCategoryProducts() {
    this.productsService.getProductByCategoryId(this.product.category._id).subscribe({
      next: (res) => {
        this.relatedProductsCategory = res.data
      }
    })
  }


  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    autoplay: true,
    autoplayTimeout: 1200,
    autoplayHoverPause: true,
    responsive: {
      0: {
        items: 1
      }
      ,
      400: {
        items: 1
      },
      550: {
        items: 2
      },
      800: {
        items: 3
      },
      1500: {
        items: 5
      }
    },
    nav: false
  }

  brands: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    autoplay: true,
    autoplayTimeout: 1200,
    autoplayHoverPause: true,
    rtl: true,
    responsive: {
      0: {
        items: 1
      }
      ,
      400: {
        items: 1
      },
      550: {
        items: 2
      },
      800: {
        items: 3
      },
      1500: {
        items: 5
      }
    },
    nav: false
  }
}
