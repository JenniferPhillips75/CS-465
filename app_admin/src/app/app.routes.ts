
import { Routes } from '@angular/router';
import { TripListing } from './components/trip-listing/trip-listing';
import { TripForm } from './components/trip-form/trip-form';
import { Login } from './components/login/login';

export const routes: Routes = [
  {
    path: '',
    component: TripListing
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'add',
    component: TripForm
  },
  {
    path: 'edit/:tripCode',
    component: TripForm
  }
];
