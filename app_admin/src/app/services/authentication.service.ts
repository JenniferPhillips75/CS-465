
import { Injectable, Inject } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { Trip } from './trip';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { BROWSER_STORAGE } from '../storage';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(
    private tripService: Trip,
    @Inject(BROWSER_STORAGE) private storage: Storage
  ) {}

  getToken(): string | null {
    return this.storage.getItem('travlr-token');
  }

  saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  logout(): void {
    this.storage.removeItem('travlr-token');
  }

  isLoggedIn(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }

  getCurrentUser(): User | null {
    const token = this.getToken();

    if (!token) {
      return null;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));

      return {
        name: payload.name,
        email: payload.email
      };
    } catch {
      return null;
    }
  }

  login(user: { email: string; password: string }): Observable<AuthResponse> {
    return this.tripService.login(user).pipe(
      tap(response => this.saveToken(response.token))
    );
  }

  register(user: User & { password: string }): Observable<AuthResponse> {
    return this.tripService.register(user).pipe(
      tap(response => this.saveToken(response.token))
    );
  }
}
