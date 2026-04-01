import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Booking } from '../models/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
   private readonly storageKey = 'flightbooking.bookings';

   createBooking(booking: Booking): Observable<Booking> {
      const bookings = this.getAllBookings();
      bookings.push(booking);
      localStorage.setItem(this.storageKey, JSON.stringify(bookings));
      return of(booking);
   }

   getBookingsByUser(userEmail: string): Observable<Booking[]> {
      const bookings = this.getAllBookings().filter((booking) => booking.userEmail === userEmail);
      return of(bookings.sort((a, b) => b.bookedAt.localeCompare(a.bookedAt)));
   }

   getBookingsByFlight(flightId: number): Observable<Booking[]> {
      const bookings = this.getAllBookings()
         .filter((booking) => booking.flightId === flightId)
         .sort((a, b) => b.bookedAt.localeCompare(a.bookedAt));

      return of(bookings);
   }

   getPassengerCountMapByFlightIds(flightIds: number[]): Observable<Record<number, number>> {
      const allBookings = this.getAllBookings();
      const countMap: Record<number, number> = {};

      flightIds.forEach((flightId) => {
         countMap[flightId] = allBookings.filter((booking) => booking.flightId === flightId).length;
      });

      return of(countMap);
   }

   private getAllBookings(): Booking[] {
      const rawBookings = localStorage.getItem(this.storageKey);
      if (!rawBookings) {
         return [];
      }

      try {
         return JSON.parse(rawBookings) as Booking[];
      } catch {
         return [];
      }
   }
}
