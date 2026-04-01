package com.flightbooking.flightbooking_backend.model;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "flights")
@Getter
@Setter
public class Flight {
   @Id
   @GeneratedValue(strategy = GenerationType.IDENTITY)
   private Long id;

   @Column(nullable = false)
   private String airline;

   @Column(nullable = false)
   private String flightNumber;

   @Column(nullable = false)
   private String departureCity;

   @Column(nullable = false)
   private String destinationCity;

   @Column(nullable = false)
   private String departureTime;

   @Column(nullable = false)
   private String arrivalTime;

   @Column(nullable = false)
   private String duration;

   @Column(nullable = false, precision = 10, scale = 2)
   private BigDecimal price;

   @Column(nullable = false)
   private Integer availableSeats;
}
