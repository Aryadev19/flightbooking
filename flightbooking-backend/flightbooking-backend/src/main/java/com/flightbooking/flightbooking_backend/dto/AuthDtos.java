package com.flightbooking.flightbooking_backend.dto;

public class AuthDtos {
   public record LoginRequest(String email, String password, String role) {
   }

   public record LoginResponse(String token, String email, String role) {
   }
}
