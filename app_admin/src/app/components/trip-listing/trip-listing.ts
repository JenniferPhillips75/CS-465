
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../../services/trip';
import { TripCard } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-listing',
  imports: [TripCard, RouterLink],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  trips = signal<any[]>([]);

  constructor(private tripService: Trip) {}

  ngOnInit(): void {
    this.tripService.getTrips().subscribe({
      next: (data: any) => {
        this.trips.set(data);
      },
      error: (error) => {
        console.error('Error loading trips:', error);
      }
    });
  }
}
