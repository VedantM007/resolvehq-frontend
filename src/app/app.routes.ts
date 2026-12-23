import { Routes } from '@angular/router';
import { authGuardFn } from '@auth0/auth0-angular';
import { rootRedirectGuard } from './core/auth/root-redirect.guard';
export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/authentication/authentication.routes').then(
        (m) => m.AUTHENTICATION_ROUTES,
      ),
  },
  
{
  path: 'dashboard',
  canActivate: [authGuardFn],
  loadComponent: () =>
    import('./layouts/customer-layout/customer-layout').then(
      (m) => m.CustomerLayout,
    ),
  children: [
    {
      path: '',
      loadComponent: () =>
        import('./features/dashboard/pages/dashboard/dashboard').then(
          (m) => m.Dashboard,
        ),
    },
  ],
},

 {
  path: '',
  pathMatch: 'full',
  canActivate: [rootRedirectGuard],
  children: [],
},
  {
    path: '**',
    redirectTo: 'auth/sign-in',
  },
];