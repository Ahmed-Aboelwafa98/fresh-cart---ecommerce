import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from '../../../../auth/models/user';
import { AllOrdersComponent } from "../../../orders/pages/all-orders/all-orders.component";
import { ProfileBodyComponent } from "../../components/profile-body/profile-body.component";

@Component({
  selector: 'app-profile',
  imports: [ProfileBodyComponent, RouterOutlet, AllOrdersComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {

  user: User = {} as User

  ngOnInit(): void {
    if (typeof window != "undefined") {
      this.user = JSON.parse(localStorage.getItem('userData')!)
    }
  }
}
