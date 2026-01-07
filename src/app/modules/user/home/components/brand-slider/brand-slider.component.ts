import { Component, inject, OnInit } from '@angular/core';
import { Brand } from '../../../products/models/product';
import { BrandsService } from '../../../barnds/services/brands.service';
import { OwlOptions, CarouselModule } from 'ngx-owl-carousel-o';
import { RouterLink } from '@angular/router';
import { SpinnerComponent } from "../../../../../shared/components/spinner/spinner.component";

@Component({
  selector: 'app-brand-slider',
  imports: [CarouselModule, RouterLink, SpinnerComponent],
  templateUrl: './brand-slider.component.html',
  styleUrl: './brand-slider.component.scss'
})
export class BrandSliderComponent implements OnInit {
  brands: Brand[] = []

  private readonly brandsService = inject(BrandsService)

  ngOnInit(): void {
    this.getAllBrands()
  }

  getAllBrands() {
    this.brandsService.getAllBrands().subscribe({
      next: (res) => {
        this.brands = res.data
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
    rtl: true,
    responsive: {
      0: {
        items: 1
      }
      ,
      400: {
        items: 2
      },
      550: {
        items: 3
      },
      740: {
        items: 4
      },
      940: {
        items: 5
      },
      1100: {
        items: 6
      }
    },
    nav: false
  }

}
