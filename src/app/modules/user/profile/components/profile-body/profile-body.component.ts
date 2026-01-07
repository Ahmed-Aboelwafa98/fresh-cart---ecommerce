import { Component, Input } from '@angular/core';
import { User } from '../../../../auth/models/user';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile-body',
  imports: [RouterLink],
  templateUrl: './profile-body.component.html',
  styleUrl: './profile-body.component.scss'
})
export class ProfileBodyComponent {
  @Input() user: User = {} as User
}
