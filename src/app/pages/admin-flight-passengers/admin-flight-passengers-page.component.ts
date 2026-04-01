import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
import { Booking } from '../../models/booking.model';
import { Flight } from '../../models/flight.model';
import { BookingService } from '../../services/booking.service';
import { FlightService } from '../../services/flight.service';

@Component({
   selector: 'app-admin-flight-passengers-page',
   imports: [AppHeaderComponent, RouterLink, DatePipe],
   templateUrl: './admin-flight-passengers-page.component.html',
   styleUrl: './admin-flight-passengers-page.component.css',
})
export class AdminFlightPassengersPageComponent {
   private readonly activatedRoute = inject(ActivatedRoute);
   private readonly bookingService = inject(BookingService);
   private readonly flightService = inject(FlightService);

   flight = signal<Flight | null>(null);
   passengers = signal<Booking[]>([]);

   constructor() {
      const flightId = Number(this.activatedRoute.snapshot.paramMap.get('id'));

      this.flightService.getFlightById(flightId).subscribe((flight) => this.flight.set(flight ?? null));
      this.bookingService.getBookingsByFlight(flightId).subscribe((bookings) => this.passengers.set(bookings));
   }
}
