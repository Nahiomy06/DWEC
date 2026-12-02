import { Router } from '@angular/router';
import { Component, inject, Input } from '@angular/core';
import { IUser } from '../../interfaces/iuser';
import { UserService } from '../../services/user-service';
import { RouterLink } from '@angular/router';
import { routes } from '../../app.routes';

@Component({
  imports: [RouterLink],
  selector: 'app-user-card',
  styleUrl: './user-card.css',
  templateUrl: './user-card.html',
})
export class UserCard {
  @Input() miUser!: IUser;
  private userService = inject(UserService);
  private router = inject(Router);

  ActualizarUser(arg0: IUser) {
    throw new Error('Method not implemented.');
  }

  deleteUser(miUser: IUser) {
    this.userService.deleteUserBy_Id(miUser._id);
  }
}
