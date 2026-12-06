
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root'
})
export class Trip {
  private apiUrl = '/api/trips';
  private authUrl = '/api';

  constructor(private http: HttpClient) {}

  getTrips(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getTrip(code: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${code}`);
  }

  addTrip(trip: any): Observable<any> {
    return this.http.post(this.apiUrl, trip);
  }

  updateTrip(code: string, trip: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${code}`, trip);
  }

  deleteTrip(code: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${code}`);
  }

  login(user: { email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.authUrl}/login`,
      user
    );
  }

  register(user: User & { password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.authUrl}/register`,
      user
    );
  }
}
