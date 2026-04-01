import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
import { Flight } from '../../models/flight.model';
import { FlightService } from '../../services/flight.service';
import { BookingService } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';

@Component({
   selector: 'app-book-flight-page',
   imports: [ReactiveFormsModule, AppHeaderComponent, RouterLink, CurrencyPipe],
   templateUrl: './book-flight-page.component.html',
   styleUrl: './book-flight-page.component.css',
})
export class BookFlightPageComponent {
   private readonly formBuilder = inject(FormBuilder);
   private readonly activatedRoute = inject(ActivatedRoute);
   private readonly flightService = inject(FlightService);
   private readonly bookingService = inject(BookingService);
   private readonly authService = inject(AuthService);
   private readonly router = inject(Router);

   flight = signal<Flight | null>(null);
   successMessage = signal<string | null>(null);

   bookingForm = this.formBuilder.group({
      passengerName: ['', [Validators.required, Validators.minLength(2)]],
      passengerAge: [18, [Validators.required, Validators.min(1)]],
      travelDate: ['', [Validators.required]],
      seatPreference: ['Window' as 'Window' | 'Aisle' | 'Middle', [Validators.required]],
   });

   totalPrice = computed(() => this.flight()?.price ?? 0);

   constructor() {
      const flightId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
      this.flightService.getFlightById(flightId).subscribe((flight) => this.flight.set(flight ?? null));
   }

   submit(): void {
      if (this.bookingForm.invalid || !this.flight()) {
         this.bookingForm.markAllAsTouched();
         return;
      }

      const formValue = this.bookingForm.getRawValue();
      const userEmail = this.authService.getCurrentUserEmail() ?? 'unknown@user.com';
      const selectedFlight = this.flight();

      if (!selectedFlight) {
         return;
      }

      this.bookingService
         .createBooking({
            id: crypto.randomUUID(),
            flightId: selectedFlight.id,
            userEmail,
            passengerName: formValue.passengerName ?? '',
            passengerAge: Number(formValue.passengerAge) || 0,
            travelDate: formValue.travelDate ?? '',
            seatPreference: (formValue.seatPreference ?? 'Window') as 'Window' | 'Aisle' | 'Middle',
            bookedAt: new Date().toISOString(),
            totalPrice: selectedFlight.price,
         })
         .subscribe(() => {
            this.successMessage.set('Flight booked successfully! Redirecting to My Bookings...');
            setTimeout(() => this.router.navigateByUrl('/bookings'), 1200);
         });
   }
}
