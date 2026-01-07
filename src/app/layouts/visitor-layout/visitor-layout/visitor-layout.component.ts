import { Component } from '@angular/core';
import { NavbarComponent } from "../../../shared/components/navbar/navbar.component";
import { FooterComponent } from "../../../shared/components/footer/footer.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-visitor-layout',
  imports: [NavbarComponent, FooterComponent, RouterOutlet],
  templateUrl: './visitor-layout.component.html',
  styleUrl: './visitor-layout.component.scss'
})
export class VisitorLayoutComponent {

}
