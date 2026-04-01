package com.flightbooking.flightbooking_backend.controller;

import static com.flightbooking.flightbooking_backend.dto.BookingDtos.BookingResponse;
import static com.flightbooking.flightbooking_backend.dto.BookingDtos.CreateBookingRequest;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.server.ResponseStatusException;

import com.flightbooking.flightbooking_backend.model.AppUser;
import com.flightbooking.flightbooking_backend.model.Booking;
import com.flightbooking.flightbooking_backend.model.Flight;
import com.flightbooking.flightbooking_backend.model.UserRole;
import com.flightbooking.flightbooking_backend.repository.AppUserRepository;
import com.flightbooking.flightbooking_backend.repository.BookingRepository;
import com.flightbooking.flightbooking_backend.repository.FlightRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

   private final BookingRepository bookingRepository;
   private final FlightRepository flightRepository;
   private final AppUserRepository appUserRepository;

   @PostMapping
   @ResponseStatus(HttpStatus.CREATED)
   public BookingResponse createBooking(@RequestBody CreateBookingRequest request) {
      Flight flight = flightRepository.findById(request.flightId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Flight not found"));

      if (flight.getAvailableSeats() <= 0) {
         throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No seats available");
      }

      AppUser user = appUserRepository.findByEmail(request.userEmail())
            .orElseGet(() -> {
               AppUser newUser = new AppUser();
               newUser.setEmail(request.userEmail());
               newUser.setPassword("temporary");
               newUser.setRole(UserRole.PASSENGER);
               return appUserRepository.save(newUser);
            });

      Booking booking = new Booking();
      booking.setUser(user);
      booking.setFlight(flight);
      booking.setPassengerName(request.passengerName());
      booking.setPassengerAge(request.passengerAge());
      booking.setTravelDate(request.travelDate());
      booking.setSeatPreference(request.seatPreference());
      booking.setTotalPrice(flight.getPrice());

      Booking savedBooking = bookingRepository.save(booking);
      flight.setAvailableSeats(flight.getAvailableSeats() - 1);
      flightRepository.save(flight);

      return toBookingResponse(savedBooking);
   }

   @GetMapping("/me")
   public List<BookingResponse> getMyBookings(@RequestParam("email") String email) {
      return bookingRepository.findByUserEmailOrderByBookedAtDesc(email)
            .stream()
            .map(this::toBookingResponse)
            .toList();
   }

   @DeleteMapping("/{bookingId}")
   public Map<String, Boolean> deleteBooking(@PathVariable String bookingId) {
      Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));

      Flight flight = booking.getFlight();
      if (flight != null) {
         flight.setAvailableSeats(flight.getAvailableSeats() + 1);
         flightRepository.save(flight);
      }

      bookingRepository.delete(booking);
      return Map.of("deleted", true);
   }

   private BookingResponse toBookingResponse(Booking booking) {
      return new BookingResponse(
            booking.getId(),
            booking.getFlight().getId(),
            booking.getUser().getEmail(),
            booking.getPassengerName(),
            booking.getPassengerAge(),
            booking.getTravelDate(),
            booking.getSeatPreference(),
            booking.getBookedAt(),
            booking.getTotalPrice());
   }
}
