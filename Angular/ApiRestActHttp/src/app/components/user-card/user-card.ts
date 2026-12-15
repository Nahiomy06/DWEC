import { Component, inject, Input } from '@angular/core';
import { IUser } from '../../interfaces/iuser';
import { UserService } from '../../services/user-service';
import { Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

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

  deleteUser(miUser: IUser) {
    Swal.fire({
      title: 'Eliminar este usuario?',
      text: 'No se puede volver a atras',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Si, borrar',
    })
      .then((result) => {
        if (result.isConfirmed) {
          Swal.fire('Deleted', 'The item has been removed.', 'success');
          this.userService.deleteUser(miUser).subscribe({
            next: (respuesta) => {
              console.log('Usuario eliminado corectamente: ' + respuesta._id);
            },
            error: (err) => {
              console.log(err.message);
            },
          });
        }
      })
      .then(() => {
        this.router.navigate(['home']);
      });
  }
}
