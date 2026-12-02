import { Routes } from '@angular/router';
import { ReactiveForm } from './pages/reactive-form/reactive-form';
import { TemplateForm } from './pages/template-form/template-form';
import { ListView } from './pages/list-view/list-view';
import { CardsGallery } from './pages/cards-gallery/cards-gallery';
import { Home } from './pages/home/home';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';
import { Page404 } from './pages/page404/page404';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'components',
        children: [
          { path: '', redirectTo: 'cards', pathMatch: 'full' },
          { path: 'cards', component: CardsGallery },
          { path: 'list-view', component: ListView },
        ],
      },
      {
        path: 'forms',
        children: [
          { path: '', redirectTo: 'reactive-form', pathMatch: 'full' },
          { path: 'reactive-form', component: ReactiveForm },
          { path: 'template-form', component: TemplateForm },
        ],
      },
    ],
  },
  { path: '**', component: Page404 },
];
