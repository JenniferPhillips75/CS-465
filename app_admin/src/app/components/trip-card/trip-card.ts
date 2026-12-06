
import { Component, Input } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Trip } from '../../services/trip';
import { AuthenticationService } from '../../services/authentication.service';

@Component({
  selector: 'app-trip-card',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  @Input() trip: any = {};

  constructor(
    private tripService: Trip,
    public authService: AuthenticationService
  ) {}

  deleteTrip(): void {
    if (confirm('Are you sure you want to delete this trip?')) {
      this.tripService.deleteTrip(this.trip.code).subscribe({
        next: () => window.location.reload(),
        error: (error) => console.error('Error deleting trip:', error)
      });
    }
  }
}
