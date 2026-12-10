import { Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AdminGuard } from './admin.guard';
import { UserManagementComponent } from './user-management/user-management.component';

export const adminRoutes: Routes = [
  {
    path: '',
    component: AdminComponent,
    canActivate: [AdminGuard],
    children: [{ path: 'user', component: UserManagementComponent }]
  }
];
