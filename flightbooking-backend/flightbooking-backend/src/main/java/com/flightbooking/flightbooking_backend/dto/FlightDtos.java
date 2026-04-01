package com.flightbooking.flightbooking_backend.dto;

import java.math.BigDecimal;

public class FlightDtos {
   public record CreateFlightRequest(
         String airline,
         String flightNumber,
         String from,
         String to,
         String departureTime,
         String arrivalTime,
         String duration,
         BigDecimal price,
         Integer availableSeats) {
   }

   public record FlightResponse(
         Long id,
         String airline,
         String flightNumber,
         String from,
         String to,
         String departureTime,
         String arrivalTime,
         String duration,
         BigDecimal price,
         Integer availableSeats) {
   }
}
