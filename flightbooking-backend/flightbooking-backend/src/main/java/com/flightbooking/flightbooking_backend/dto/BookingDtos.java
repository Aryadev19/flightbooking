package com.flightbooking.flightbooking_backend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class BookingDtos {
   public record CreateBookingRequest(
         Long flightId,
         String userEmail,
         String passengerName,
         Integer passengerAge,
         LocalDate travelDate,
         String seatPreference) {
   }

   public record BookingResponse(
         String id,
         Long flightId,
         String userEmail,
         String passengerName,
         Integer passengerAge,
         LocalDate travelDate,
         String seatPreference,
         LocalDateTime bookedAt,
         BigDecimal totalPrice) {
   }

   public record FlightPassengerResponse(
         String bookingId,
         String passengerName,
         Integer passengerAge,
         String userEmail,
         LocalDate travelDate,
         String seatPreference,
         LocalDateTime bookedAt) {
   }
}
