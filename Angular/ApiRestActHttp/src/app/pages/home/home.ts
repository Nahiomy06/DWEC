import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { UserService } from '../../services/user-service';
import { IUser } from '../../interfaces/iuser';
import { UserCard } from '../../components/user-card/user-card';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  imports: [UserCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class Home {
  userService = inject(UserService);
  page = signal(1);

  user = rxResource({
    params: () => this.page(),
    stream: ({ params: currentPage }) => this.userService.getAllUsers(currentPage),
  });

  pages(totalPages?: number): number[] {
    return totalPages ? Array.from({ length: totalPages }, (_, i) => i + 1) : [];
  }
}
