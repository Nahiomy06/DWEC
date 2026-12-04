import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IUser } from '../../interfaces/iuser';
import { UserService } from '../../services/user-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-user-form',
  styleUrl: './user-form.css',
  templateUrl: './user-form.html',
})
export class UserForm {
  userForm!: FormGroup<any>;
  isNew: boolean;
  private editingId?: number;
  private userService = inject(UserService);
  private router = inject(Router);
  activatedRoute = inject(ActivatedRoute);

  constructor() {
    this.isNew = true;
    this.userForm = new FormGroup({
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
      image: new FormControl(null, [
        Validators.required,
        Validators.pattern(/\.(jpe?g|png|gif|webp|bmp|svg|avif)([?#].*)?$/i),
      ]),
    });
  }

  getDataForm() {
    let user = this.userForm.value as IUser;
    if (this.isNew) {
      this.userService.insertUser(user);
      alert('Usuario añadido');
    } else if (this.editingId !== undefined) {
      user.id = this.editingId!;
      this.userService.updateUser(user);
      alert('Usuario actualizado');
    }

    this.userForm.reset();
    this.router.navigate(['/home']);
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params: any) => {
      let _id: string = params._id;
      if (_id != undefined) {
        this.isNew = false;
        let user = this.userService.getUserById(_id);
        if (user != undefined) {
          this.editingId = user.id;
          this.userForm = new FormGroup({
            first_name: new FormControl(user.first_name, [Validators.required]),
            last_name: new FormControl(user.last_name, [Validators.required]),
            email: new FormControl(user.email, [Validators.required]),
            image: new FormControl(user.image, [Validators.required]),
          });
        }
      }
    });
  }

  checkControl(FormControlName: string, Validator: string): boolean | undefined {
    return (
      this.userForm.get(FormControlName)?.hasError(Validator) &&
      this.userForm.get(FormControlName)?.touched
    );
  }
}
