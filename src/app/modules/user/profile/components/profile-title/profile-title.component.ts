import { Component, Input } from '@angular/core';
import { User } from '../../../../auth/models/user';

@Component({
  selector: 'app-profile-title',
  imports: [],
  templateUrl: './profile-title.component.html',
  styleUrl: './profile-title.component.scss'
})
export class ProfileTitleComponent {
  @Input() user: User = {} as User
}
