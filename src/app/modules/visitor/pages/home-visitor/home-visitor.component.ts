import { Component } from '@angular/core';
import { NavbarComponent } from "../../../../shared/components/navbar/navbar.component";
import { MainSliderComponent } from "../../../user/home/components/main-slider/main-slider.component";
import { CategorySliderComponent } from "../../../user/home/components/category-slider/category-slider.component";
import { ProductsComponent } from "../../../user/products/pages/products/products.component";
import { BrandSliderComponent } from "../../../user/home/components/brand-slider/brand-slider.component";

@Component({
  selector: 'app-home-visitor',
  imports: [MainSliderComponent, CategorySliderComponent, ProductsComponent, BrandSliderComponent],
  templateUrl: './home-visitor.component.html',
  styleUrl: './home-visitor.component.scss'
})
export class HomeVisitorComponent {

}
