package com.flightbooking.flightbooking_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.flightbooking.flightbooking_backend.model.Booking;

public interface BookingRepository extends JpaRepository<Booking, String> {
   List<Booking> findByUserEmailOrderByBookedAtDesc(String userEmail);

   List<Booking> findByFlightIdOrderByBookedAtDesc(Long flightId);

   long countByFlightId(Long flightId);

   long deleteByFlightId(Long flightId);
}
