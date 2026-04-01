import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
   {
      path: 'login',
      loadComponent: () => import('./pages/login/login-page.component').then((m) => m.LoginPageComponent),
   },
   {
      path: 'flights',
      canActivate: [authGuard],
      loadComponent: () => import('./pages/flights/flights-page.component').then((m) => m.FlightsPageComponent),
   },
   {
      path: 'book/:id',
      canActivate: [authGuard],
      loadComponent: () => import('./pages/book-flight/book-flight-page.component').then((m) => m.BookFlightPageComponent),
   },
   {
      path: 'bookings',
      canActivate: [authGuard],
      loadComponent: () => import('./pages/bookings/bookings-page.component').then((m) => m.BookingsPageComponent),
   },
   {
      path: 'admin/flights/:id/passengers',
      canActivate: [adminGuard],
      loadComponent: () =>
         import('./pages/admin-flight-passengers/admin-flight-passengers-page.component').then(
            (m) => m.AdminFlightPassengersPageComponent
         ),
   },
   { path: '', pathMatch: 'full', redirectTo: 'login' },
   { path: '**', redirectTo: 'login' },
];
