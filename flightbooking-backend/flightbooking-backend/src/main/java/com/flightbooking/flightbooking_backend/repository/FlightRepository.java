package com.flightbooking.flightbooking_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.flightbooking.flightbooking_backend.model.Flight;

public interface FlightRepository extends JpaRepository<Flight, Long> {
}
