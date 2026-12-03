import { Service, signal } from '@angular/core';
import { IUser } from '../interfaces/iuser';

@Service()
export class UserService {
  private arrUsers = signal<IUser[]>([]);
  private url: string = 'https://peticiones.online/api/users';
  private id: number;

  constructor() {
    this.id = 23;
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

  insertUser(user: IUser): void {
    if (!this.arrUsers().includes(user) && user != null) {
      user.id = this.id;
      user._id = crypto.randomUUID();
      this.arrUsers.update((list) => [...list, user]);
      this.id++;
    }
  }

  updateUser(user: IUser): void {
    let i = this.arrUsers().findIndex((usuario) => usuario.id == user.id);
    if (i === -1) {
      return;
    }
    user._id = this.arrUsers()[i]._id;

    this.arrUsers.update((list) => [...list.filter((us) => us._id !== user._id), user]);
  }

  getUserById(_id: string): IUser | undefined {
    return this.arrUsers().find((us) => us._id === _id);
  }
}
