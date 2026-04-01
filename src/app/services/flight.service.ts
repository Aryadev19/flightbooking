import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Flight, FlightSearchCriteria, NewFlightInput } from '../models/flight.model';

@Injectable({ providedIn: 'root' })
export class FlightService {
   private readonly storageKey = 'flightbooking.flights';
   private readonly seedFlights: Flight[] = [
      {
         id: 1,
         airline: 'SkyJet Airways',
         flightNumber: 'SJ102',
         from: 'Delhi',
         to: 'Mumbai',
         departureTime: '06:20',
         arrivalTime: '08:30',
         duration: '2h 10m',
         price: 5600,
         availableSeats: 18,
      },
      {
         id: 2,
         airline: 'IndiWings',
         flightNumber: 'IW512',
         from: 'Delhi',
         to: 'Bengaluru',
         departureTime: '09:10',
         arrivalTime: '11:50',
         duration: '2h 40m',
         price: 6900,
         availableSeats: 11,
      },
      {
         id: 3,
         airline: 'BlueCloud',
         flightNumber: 'BC224',
         from: 'Mumbai',
         to: 'Chennai',
         departureTime: '12:45',
         arrivalTime: '14:55',
         duration: '2h 10m',
         price: 6300,
         availableSeats: 7,
      },
      {
         id: 4,
         airline: 'GoSwift',
         flightNumber: 'GS308',
         from: 'Kolkata',
         to: 'Delhi',
         departureTime: '15:20',
         arrivalTime: '17:35',
         duration: '2h 15m',
         price: 6100,
         availableSeats: 20,
      },
      {
         id: 5,
         airline: 'SkyJet Airways',
         flightNumber: 'SJ451',
         from: 'Hyderabad',
         to: 'Pune',
         departureTime: '18:00',
         arrivalTime: '19:25',
         duration: '1h 25m',
         price: 4700,
         availableSeats: 14,
      },
      {
         id: 6,
         airline: 'IndiWings',
         flightNumber: 'IW702',
         from: 'Delhi',
         to: 'Goa',
         departureTime: '21:15',
         arrivalTime: '23:35',
         duration: '2h 20m',
         price: 7400,
         availableSeats: 9,
      },
   ];

   getFlights(): Observable<Flight[]> {
      return of(this.readFlights());
   }

   getFlightById(id: number): Observable<Flight | undefined> {
      return of(this.readFlights().find((flight) => flight.id === id));
   }

   searchFlights(criteria: FlightSearchCriteria): Observable<Flight[]> {
      const passengers = Number(criteria.passengers) || 1;
      const flights = this.readFlights();

      const filteredFlights = flights.filter((flight) => {
         const fromMatch = !criteria.from || flight.from.toLowerCase().includes(criteria.from.toLowerCase());
         const toMatch = !criteria.to || flight.to.toLowerCase().includes(criteria.to.toLowerCase());
         const seatsMatch = flight.availableSeats >= passengers;

         return fromMatch && toMatch && seatsMatch;
      });

      return of(filteredFlights);
   }

   addFlight(input: NewFlightInput): Observable<Flight> {
      const flights = this.readFlights();
      const maxId = flights.reduce((max, flight) => Math.max(max, flight.id), 0);
      const newFlight: Flight = {
         ...input,
         id: maxId + 1,
      };

      flights.push(newFlight);
      this.writeFlights(flights);

      return of(newFlight);
   }

   deleteFlight(flightId: number): Observable<boolean> {
      const flights = this.readFlights();
      const nextFlights = flights.filter((flight) => flight.id !== flightId);
      const wasDeleted = nextFlights.length !== flights.length;

      if (wasDeleted) {
         this.writeFlights(nextFlights);
      }

      return of(wasDeleted);
   }

   private readFlights(): Flight[] {
      const storedFlights = localStorage.getItem(this.storageKey);

      if (!storedFlights) {
         this.writeFlights(this.seedFlights);
         return [...this.seedFlights];
      }

      try {
         const parsedFlights = JSON.parse(storedFlights) as Flight[];
         if (!Array.isArray(parsedFlights)) {
            this.writeFlights(this.seedFlights);
            return [...this.seedFlights];
         }

         return parsedFlights;
      } catch {
         this.writeFlights(this.seedFlights);
         return [...this.seedFlights];
      }
   }

   private writeFlights(flights: Flight[]): void {
      localStorage.setItem(this.storageKey, JSON.stringify(flights));
   }
}
