import { Routes } from '@angular/router';
import { About } from './MyComponents/about/about';
import { Todos } from './MyComponents/todos/todos';

export const routes: Routes = [
    {
    path: '',
    component: Todos,
  },
  {
    path: 'about',
    component: About,
  },
];
