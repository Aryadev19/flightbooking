package com.flightbooking.flightbooking_backend.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "bookings")
@Getter
@Setter
public class Booking {
   @Id
   private String id;

   @ManyToOne(fetch = FetchType.LAZY)
   @JoinColumn(name = "user_id", nullable = false)
   private AppUser user;

   @ManyToOne(fetch = FetchType.LAZY)
   @JoinColumn(name = "flight_id", nullable = false)
   private Flight flight;

   @Column(nullable = false)
   private String passengerName;

   @Column(nullable = false)
   private Integer passengerAge;

   @Column(nullable = false)
   private LocalDate travelDate;

   @Column(nullable = false)
   private String seatPreference;

   @Column(nullable = false)
   private LocalDateTime bookedAt;

   @Column(nullable = false, precision = 10, scale = 2)
   private BigDecimal totalPrice;

   @PrePersist
   void prePersist() {
      if (id == null || id.isBlank()) {
         id = UUID.randomUUID().toString();
      }
      if (bookedAt == null) {
         bookedAt = LocalDateTime.now();
      }
   }
}
