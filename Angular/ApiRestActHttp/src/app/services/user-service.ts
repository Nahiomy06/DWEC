import { inject, Service, signal } from '@angular/core';
import { IUser } from '../interfaces/iuser';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IUserResponse } from '../interfaces/iuser-response';

@Service()
export class UserService {
  private httpClient = inject(HttpClient);

  private url: string = 'https://peticiones.online/api/users';
  private id: number;

  constructor() {
    this.id = 23;
  }

  getAllUsers(page: number) {
    return this.httpClient.get<IUserResponse>(`${this.url}?page=${page}`);
  }

  getUserById(_id: string): Observable<IUser> {
    return this.httpClient.get<IUser>(this.url + '/' + _id);
  }

  deleteUser(user: IUser) {
    return this.httpClient.delete<IUser>(this.url + '/' + user._id);
  }

  insertUser(user: Omit<IUser, '_id'>) {
    return this.httpClient.post<IUser>(this.url, user);
  }

  updateUser(user: IUser) {
    return this.httpClient.put<IUser>(this.url + '/' + user._id, user);
  }
}
