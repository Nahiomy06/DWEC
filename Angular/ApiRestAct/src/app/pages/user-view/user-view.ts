import { Component, inject, Input } from '@angular/core';
import { IUser } from '../../interfaces/iuser';
import { UserService } from '../../services/user-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-user-view',
  styleUrl: './user-view.css',
  templateUrl: './user-view.html',
})
export class UserView {
  @Input() miUser!: IUser;
  private userService = inject(UserService);
  private router = inject(Router);
  activatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params: any) => {
      const idParam: string | undefined = params.id;

      if (idParam !== undefined) {
        const found = this.userService
          .getAllUsers()
          .find((u) => String(u.id) === idParam || u._id === idParam);

        if (found) {
          this.miUser = found;
          return;
        }
      }
    });
  }

  ActualizarUser(arg0: IUser) {
    throw new Error('Method not implemented.');
  }

  deleteUser(miUser: IUser) {
    this.userService.deleteUserBy_Id(miUser._id);
  }
}
