import { Routes } from '@angular/router';
import { AppLayout } from './components/app-layout/app-layout';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Profile } from './pages/profile/profile';
import { Redirection } from './pages/redirection/redirection';
import { Register } from './pages/register/register';
import { ShortUrlDetails } from './pages/short-url-details/short-url-details';
import { Urls } from './pages/urls/urls';

export const routes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [
      { path: '', pathMatch: 'full', component: Home },
      { path: 'urls', component: Urls },
      { path: 'urls/:id', component: ShortUrlDetails },
      { path: 'register', component: Register },
      { path: 'login', component: Login },
      { path: 'me', component: Profile },
    ],
  },
  { path: ':code', component: Redirection },
];
