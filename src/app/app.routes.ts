import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './webapp/pages/dashboard/dashboard.component';
import { SuspectDetailsComponent } from './webapp/pages/suspect-details/suspect-details.component';
import { authGuard } from './auth/guard/auth.guard';

export const routes: Routes = [
  { path: '', component: LoginComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'suspect/:id',
    component: SuspectDetailsComponent,
    canActivate: [authGuard]
  }
];
