import { Component, inject, Input } from '@angular/core';
import { IUser } from '../../interfaces/iuser';
import { UserService } from '../../services/user-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-user-card',
  styleUrl: './user-card.css',
  templateUrl: './user-card.html',
})
export class UserCard {
  @Input() miUser!: IUser;
  private userService = inject(UserService);

  deleteUser(miUser: IUser) {
    this.userService.deleteUserBy_Id(miUser._id);
  }
}
