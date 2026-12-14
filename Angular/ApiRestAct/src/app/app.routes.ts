import { UserView } from './pages/user-view/user-view';
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Page404 } from './pages/page404/page404';
import { UserForm } from './pages/user-form/user-form';
import { Alerts } from './components/alerts/alerts';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: Home },
  { path: 'usuarioview/:id', component: UserView },
  { path: 'newuser', component: UserForm },
  { path: 'updateuser/:_id', component: UserForm },
  { path: 'alerts', component: Alerts },

  { path: '**', component: Page404 },
];
