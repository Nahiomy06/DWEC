import { Service, signal } from '@angular/core';
import { IUser } from '../interfaces/iuser';

@Service()
export class UserService {
  private arrUsers = signal<IUser[]>([]);
  private url: string = 'https://peticiones.online/api/users';

  constructor() {
    this.connectProductos();
  }

  private connectProductos() {
    fetch(this.url)
      .then((response) => response.json())
      .then((datos) => {
        const users = (datos.results ?? []).map((element: any) => element as IUser);
        this.arrUsers.set(users);
        console.log('Users loaded:', this.arrUsers());
      });

    console.log(this.arrUsers);
    return this.arrUsers;
  }

  getAllUsers(): IUser[] {
    return this.arrUsers();
  }

  deleteUserBy_Id(_id?: string) {
    if (!_id) {
      return;
    }
    this.arrUsers.update((list) => list.filter((user) => user._id !== _id));
  }
}
