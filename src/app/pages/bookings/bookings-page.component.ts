import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
import { Booking } from '../../models/booking.model';
import { BookingService } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';
import { FlightService } from '../../services/flight.service';
import { Flight } from '../../models/flight.model';

interface BookingView extends Booking {
   flight?: Flight;
}

@Component({
   selector: 'app-bookings-page',
   imports: [AppHeaderComponent, RouterLink, DatePipe, CurrencyPipe],
   templateUrl: './bookings-page.component.html',
   styleUrl: './bookings-page.component.css',
})
export class BookingsPageComponent {
   private readonly bookingService = inject(BookingService);
   private readonly authService = inject(AuthService);
   private readonly flightService = inject(FlightService);

   bookings = signal<BookingView[]>([]);

   constructor() {
      const userEmail = this.authService.getCurrentUserEmail() ?? '';

      this.bookingService.getBookingsByUser(userEmail).subscribe((bookings) => {
         this.flightService.getFlights().subscribe((flights) => {
            const bookingViews = bookings.map((booking) => ({
               ...booking,
               flight: flights.find((flight) => flight.id === booking.flightId),
            }));

            this.bookings.set(bookingViews);
         });
      });
   }
}
