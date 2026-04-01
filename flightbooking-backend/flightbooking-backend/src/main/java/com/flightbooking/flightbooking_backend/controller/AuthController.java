package com.flightbooking.flightbooking_backend.controller;

import static com.flightbooking.flightbooking_backend.dto.AuthDtos.LoginRequest;
import static com.flightbooking.flightbooking_backend.dto.AuthDtos.LoginResponse;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.flightbooking.flightbooking_backend.model.AppUser;
import com.flightbooking.flightbooking_backend.model.UserRole;
import com.flightbooking.flightbooking_backend.repository.AppUserRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

   private final AppUserRepository appUserRepository;

   @PostMapping("/login")
   public LoginResponse login(@RequestBody LoginRequest request) {
      UserRole requestedRole = "admin".equalsIgnoreCase(request.role()) ? UserRole.ADMIN : UserRole.PASSENGER;

      AppUser user = appUserRepository.findByEmail(request.email())
            .orElseGet(() -> {
               AppUser newUser = new AppUser();
               newUser.setEmail(request.email());
               newUser.setPassword(request.password());
               newUser.setRole(requestedRole);
               return appUserRepository.save(newUser);
            });

      user.setRole(requestedRole);
      user.setPassword(request.password());
      appUserRepository.save(user);

      String token = "mock-token-" + System.currentTimeMillis();
      return new LoginResponse(token, user.getEmail(), user.getRole().name());
   }
}
