import { Routes } from '@angular/router';
import { PostList } from './post-list/post-list';
import { Login } from './login/login';

export const routes: Routes = [
    { path: '', component: PostList },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' }
];
