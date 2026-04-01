export interface Booking {
   id: string;
   flightId: number;
   userEmail: string;
   passengerName: string;
   passengerAge: number;
   travelDate: string;
   seatPreference: 'Window' | 'Aisle' | 'Middle';
   bookedAt: string;
   totalPrice: number;
}
