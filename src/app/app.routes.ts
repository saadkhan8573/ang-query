import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoginComponent } from './features/auth/login/login.component';
import { AuthGuard } from './core/auth';
import { TodoListComponent } from './pages/dashboard/todo-list/todo-list.component';

// Define routes
export const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'dashboard/list',
    component: TodoListComponent,
    canActivate: [AuthGuard],
  },
  { path: '', pathMatch: 'full', component: LoginComponent },
  { path: '**', redirectTo: '/' },
];
