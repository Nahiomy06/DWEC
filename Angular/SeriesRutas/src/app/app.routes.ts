import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { SeriesList } from './pages/series-list/series-list';
import { SeriesForm } from './pages/series-form/series-form';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: Home },
  { path: 'series', component: SeriesList },
  { path: 'nuevaserie', component: SeriesForm },
  { path: 'serie/:_id', component: SeriesForm },
  { path: '**', component: NotFound },
];
