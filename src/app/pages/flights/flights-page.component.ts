import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Flight } from '../../models/flight.model';
import { FlightService } from '../../services/flight.service';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
import { CurrencyPipe } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { BookingService } from '../../services/booking.service';

@Component({
   selector: 'app-flights-page',
   imports: [ReactiveFormsModule, RouterLink, AppHeaderComponent, CurrencyPipe],
   templateUrl: './flights-page.component.html',
   styleUrl: './flights-page.component.css',
})
export class FlightsPageComponent {
   private readonly formBuilder = inject(FormBuilder);
   private readonly flightService = inject(FlightService);
   private readonly authService = inject(AuthService);
   private readonly bookingService = inject(BookingService);

   flights = signal<Flight[]>([]);
   isAdmin = signal<boolean>(this.authService.isAdmin());
   passengerCountMap = signal<Record<number, number>>({});

   searchForm = this.formBuilder.group({
      from: [''],
      to: [''],
      departureDate: [''],
      passengers: [1],
   });

   addFlightForm = this.formBuilder.group({
      airline: ['', [Validators.required]],
      flightNumber: ['', [Validators.required]],
      from: ['', [Validators.required]],
      to: ['', [Validators.required]],
      departureTime: ['', [Validators.required]],
      arrivalTime: ['', [Validators.required]],
      duration: ['', [Validators.required]],
      price: [5000, [Validators.required, Validators.min(1)]],
      availableSeats: [10, [Validators.required, Validators.min(1)]],
   });

   constructor() {
      this.loadFlights();
   }

   loadFlights(): void {
      this.flightService.getFlights().subscribe((flights) => {
         this.flights.set(flights);
         this.refreshPassengerCounts(flights);
      });
   }

   search(): void {
      const formValue = this.searchForm.getRawValue();
      this.flightService
         .searchFlights({
            from: formValue.from ?? undefined,
            to: formValue.to ?? undefined,
            departureDate: formValue.departureDate ?? undefined,
            passengers: formValue.passengers ?? 1,
         })
         .subscribe((flights) => {
            this.flights.set(flights);
            this.refreshPassengerCounts(flights);
         });
   }

   reset(): void {
      this.searchForm.reset({ from: '', to: '', departureDate: '', passengers: 1 });
      this.loadFlights();
   }

   addFlight(): void {
      if (!this.isAdmin() || this.addFlightForm.invalid) {
         this.addFlightForm.markAllAsTouched();
         return;
      }

      const formValue = this.addFlightForm.getRawValue();

      this.flightService
         .addFlight({
            airline: formValue.airline ?? '',
            flightNumber: formValue.flightNumber ?? '',
            from: formValue.from ?? '',
            to: formValue.to ?? '',
            departureTime: formValue.departureTime ?? '',
            arrivalTime: formValue.arrivalTime ?? '',
            duration: formValue.duration ?? '',
            price: Number(formValue.price) || 0,
            availableSeats: Number(formValue.availableSeats) || 0,
         })
         .subscribe(() => {
            this.addFlightForm.reset({
               airline: '',
               flightNumber: '',
               from: '',
               to: '',
               departureTime: '',
               arrivalTime: '',
               duration: '',
               price: 5000,
               availableSeats: 10,
            });
            this.loadFlights();
         });
   }

   deleteFlight(flightId: number): void {
      if (!this.isAdmin()) {
         return;
      }

      this.flightService.deleteFlight(flightId).subscribe(() => this.loadFlights());
   }

   passengerCount(flightId: number): number {
      return this.passengerCountMap()[flightId] ?? 0;
   }

   private refreshPassengerCounts(flights: Flight[]): void {
      if (!this.isAdmin()) {
         this.passengerCountMap.set({});
         return;
      }

      this.bookingService
         .getPassengerCountMapByFlightIds(flights.map((flight) => flight.id))
         .subscribe((countMap) => this.passengerCountMap.set(countMap));
   }
}
