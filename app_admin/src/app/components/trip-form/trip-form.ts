
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Trip } from '../../services/trip';

@Component({
  selector: 'app-trip-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './trip-form.html',
  styleUrl: './trip-form.css'
})
export class TripForm implements OnInit {
  trip: any = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: 0,
    image: '',
    description: ''
  };

  editing = false;

  constructor(
    private tripService: Trip,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('tripCode');

    if (code) {
      this.editing = true;

      this.tripService.getTrip(code).subscribe({
        next: (data: any) => {
          this.trip = {
            code: data.code,
            name: data.name,
            length: data.length,
            start: data.start.substring(0, 10),
            resort: data.resort,
            perPerson: data.perPerson,
            image: data.image,
            description: data.description
          };

          this.cdr.detectChanges();
          console.log('Form data assigned:', this.trip);
        },
        error: (error) => {
          console.error('Error loading trip:', error);
          alert('Unable to load trip.');
        }
      });
    }
  }

  saveTrip(): void {
    const request = this.tripService.updateTrip(this.trip.code, this.trip);

    request.subscribe({
      next: () => {
        alert('Trip updated successfully!');
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error updating trip:', error);
        alert('Unable to update trip.');
      }
    });
  }
}
