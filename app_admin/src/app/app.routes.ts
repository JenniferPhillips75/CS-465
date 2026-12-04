
import { Routes } from '@angular/router';
import { TripListing } from './components/trip-listing/trip-listing';
import { TripForm } from './components/trip-form/trip-form';

export const routes: Routes = [
  {
    path: '',
    component: TripListing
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
