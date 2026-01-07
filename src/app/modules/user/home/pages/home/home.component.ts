import { Component } from '@angular/core';
import { MainSliderComponent } from "../../components/main-slider/main-slider.component";
import { CategorySliderComponent } from "../../components/category-slider/category-slider.component";
import { ProductsComponent } from "../../../products/pages/products/products.component";
import { BrandSliderComponent } from "../../components/brand-slider/brand-slider.component";

@Component({
  selector: 'app-home',
  imports: [MainSliderComponent, CategorySliderComponent, ProductsComponent, BrandSliderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
