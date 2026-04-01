export interface Flight {
   id: number;
   airline: string;
   flightNumber: string;
   from: string;
   to: string;
   departureTime: string;
   arrivalTime: string;
   duration: string;
   price: number;
   availableSeats: number;
}

export type NewFlightInput = Omit<Flight, 'id'>;

export interface FlightSearchCriteria {
   from?: string;
   to?: string;
   departureDate?: string;
   passengers?: number;
}
