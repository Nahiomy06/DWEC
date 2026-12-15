import { Component, computed, effect, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IUser } from '../../interfaces/iuser';
import { UserService } from '../../services/user-service';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { UserCard } from '../../components/user-card/user-card';
import Swal from 'sweetalert2';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-user-form',
  styleUrl: './user-form.css',
  templateUrl: './user-form.html',
})
export class UserForm {
  userForm!: FormGroup<any>;

  isNew = computed(() => !this._id());
  _id = input<string>();

  private userService = inject(UserService);
  private router = inject(Router);
  activatedRoute = inject(ActivatedRoute);

  user = rxResource({
    params: () => this._id(),
    stream: ({ params: _id }) => this.userService.getUserById(_id),
  });

  constructor() {
    this.userForm = new FormGroup({
      _id: new FormControl(null, []),
      id: new FormControl(null, []),
      first_name: new FormControl(null, [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50),
      ]),
      last_name: new FormControl(null, [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50),
      ]),
      email: new FormControl(null, [
        Validators.required,
        Validators.pattern(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/),
      ]),
      image: new FormControl(null, [Validators.required]),
    });

    effect(() => {
      const u = this.user.value();
      if (u) {
        this.userForm.patchValue(u);
      }
    });
  }

  getDataForm() {
    let user = this.userForm.value as IUser;
    if (this.isNew()) {
      user.id = -1;
      this.userService.insertUser(user).subscribe({
        next: (respuesta) => {
          console.log('Usuario creado corectamente: ' + respuesta.id);

          Swal.fire({
            title: 'Usuario añadido',
            text: 'El usuario se ha creado correctamente.',
            icon: 'success',
            confirmButtonText: 'Aceptar',
          });
        },
        error: (err) => {
          console.log(err.message);
        },
      });
    } else {
      this.userService.updateUser(user).subscribe({
        next: (respuesta) => {
          console.log('Usuario actualizado corectamente: ' + respuesta.id);

          Swal.fire({
            title: 'Usuario actualizado',
            text: 'Los cambios se han guardado correctamente.',
            icon: 'success',
            confirmButtonText: 'Aceptar',
          });
        },
        error: (err) => {
          console.log(err.message);
        },
      });
    }

    this.userForm.reset();
    this.router.navigate(['/home']);
  }

  checkControl(FormControlName: string, Validator: string): boolean | undefined {
    return (
      this.userForm.get(FormControlName)?.hasError(Validator) &&
      this.userForm.get(FormControlName)?.touched
    );
  }
}
