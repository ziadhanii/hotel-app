import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Reservation } from '../models/reservation';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000';

  getReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.url}/reservations`);
  }

  getReservation(id: string): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.url}/reservation/${id}`);
  }

  addReservation(reservation: Reservation): Observable<void> {
    return this.http.post<void>(`${this.url}/reservation`, reservation);
  }

  updateReservation(id: string, reservation: Reservation): Observable<void> {
    return this.http.put<void>(`${this.url}/reservation/${id}`, reservation);
  }

  deleteReservation(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/reservation/${id}`);
  }
}
