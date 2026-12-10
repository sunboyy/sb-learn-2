import { Routes } from '@angular/router';
import { SettingsComponent } from './settings.component';
import { AuthGuard } from '../auth/auth.guard';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { PreferencesComponent } from './preferences/preferences.component';

export const settingsRoutes: Routes = [
  {
    path: '',
    component: SettingsComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'change-password', component: ChangePasswordComponent },
      { path: 'preferences', component: PreferencesComponent }
    ]
  }
];
