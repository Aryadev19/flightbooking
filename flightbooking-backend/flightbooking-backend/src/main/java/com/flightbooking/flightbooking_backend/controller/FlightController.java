package com.flightbooking.flightbooking_backend.controller;

import static com.flightbooking.flightbooking_backend.dto.BookingDtos.FlightPassengerResponse;
import static com.flightbooking.flightbooking_backend.dto.FlightDtos.CreateFlightRequest;
import static com.flightbooking.flightbooking_backend.dto.FlightDtos.FlightResponse;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.flightbooking.flightbooking_backend.model.Booking;
import com.flightbooking.flightbooking_backend.model.Flight;
import com.flightbooking.flightbooking_backend.repository.BookingRepository;
import com.flightbooking.flightbooking_backend.repository.FlightRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/flights")
@RequiredArgsConstructor
public class FlightController {

   private final FlightRepository flightRepository;
   private final BookingRepository bookingRepository;

   @GetMapping
   public List<FlightResponse> getFlights() {
      return flightRepository.findAll().stream().map(this::toFlightResponse).toList();
   }

   @GetMapping("/{flightId}")
   public FlightResponse getFlight(@PathVariable Long flightId) {
      Flight flight = flightRepository.findById(flightId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Flight not found"));
      return toFlightResponse(flight);
   }

   @GetMapping("/search")
   public List<FlightResponse> searchFlights(
         @RequestParam(required = false) String from,
         @RequestParam(required = false) String to,
         @RequestParam(required = false) Integer passengers) {
      int requiredSeats = passengers == null ? 1 : passengers;

      return flightRepository.findAll().stream()
            .filter(f -> from == null || f.getDepartureCity().toLowerCase().contains(from.toLowerCase()))
            .filter(f -> to == null || f.getDestinationCity().toLowerCase().contains(to.toLowerCase()))
            .filter(f -> f.getAvailableSeats() >= requiredSeats)
            .map(this::toFlightResponse)
            .toList();
   }

   @PostMapping
   @ResponseStatus(HttpStatus.CREATED)
   public FlightResponse createFlight(@RequestBody CreateFlightRequest request) {
      Flight flight = new Flight();
      flight.setAirline(request.airline());
      flight.setFlightNumber(request.flightNumber());
      flight.setDepartureCity(request.from());
      flight.setDestinationCity(request.to());
      flight.setDepartureTime(request.departureTime());
      flight.setArrivalTime(request.arrivalTime());
      flight.setDuration(request.duration());
      flight.setPrice(request.price());
      flight.setAvailableSeats(request.availableSeats());

      return toFlightResponse(flightRepository.save(flight));
   }

   @DeleteMapping("/{flightId}")
   public Map<String, Boolean> deleteFlight(@PathVariable Long flightId) {
      if (!flightRepository.existsById(flightId)) {
         throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Flight not found");
      }

      bookingRepository.deleteByFlightId(flightId);
      flightRepository.deleteById(flightId);
      return Map.of("deleted", true);
   }

   @GetMapping("/{flightId}/passengers")
   public List<FlightPassengerResponse> getFlightPassengers(@PathVariable Long flightId) {
      List<Booking> bookings = bookingRepository.findByFlightIdOrderByBookedAtDesc(flightId);
      return bookings.stream()
            .map(booking -> new FlightPassengerResponse(
                  booking.getId(),
                  booking.getPassengerName(),
                  booking.getPassengerAge(),
                  booking.getUser().getEmail(),
                  booking.getTravelDate(),
                  booking.getSeatPreference(),
                  booking.getBookedAt()))
            .toList();
   }

   @GetMapping("/{flightId}/passengers/count")
   public Map<String, Long> getFlightPassengerCount(@PathVariable Long flightId) {
      long count = bookingRepository.countByFlightId(flightId);
      return Map.of("flightId", flightId, "count", count);
   }

   private FlightResponse toFlightResponse(Flight flight) {
      return new FlightResponse(
            flight.getId(),
            flight.getAirline(),
            flight.getFlightNumber(),
            flight.getDepartureCity(),
            flight.getDestinationCity(),
            flight.getDepartureTime(),
            flight.getArrivalTime(),
            flight.getDuration(),
            flight.getPrice(),
            flight.getAvailableSeats());
   }
}
