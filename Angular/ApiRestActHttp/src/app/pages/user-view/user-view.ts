import { Component, inject, Input, signal } from '@angular/core';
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
  miUser = signal<IUser | undefined>(undefined);
  private userService = inject(UserService);
  private router = inject(Router);
  activatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params) => {
      const idParam: string | undefined = params['id'] ?? params['_id'];

      if (idParam) {
        this.userService.getUserById(idParam).subscribe({
          next: (user) => {
            this.miUser.set(user);
          },
          error: (err) => {
            console.error(err);
          },
        });
      }
    });
  }

  deleteUser(miUser: IUser) {
    this.userService.deleteUser(miUser).subscribe({
      next: (respuesta) => {
        console.log('Usuario eliminado corectamente: ' + respuesta._id);
        alert('Usuario eliminado correctamente: ' + respuesta._id);
      },
      error: (err) => {
        console.log(err.message);
      },
    });
    this.router.navigate(['home']);
  }
}
