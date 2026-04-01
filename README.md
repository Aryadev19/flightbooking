# Flight Booking Frontend (Angular)

This is a complete Angular frontend for a flight booking app with:

- Login flow with roles (`passenger` / `admin`)
- Protected routes
- Flight listing + search
- Flight booking form
- My bookings page
- Admin flight management (add/delete flights)
- Admin passenger insights (booking count and passenger list per flight)

For now, data is mocked in frontend services (`localStorage` + in-memory flights), so you can run and test UI flows immediately.

## Tech Stack

- Angular `21`
- Standalone components + Angular Router
- Reactive Forms
- Vitest for unit tests

## Project Structure

- `src/app/pages/login` - Login page
- `src/app/pages/flights` - Search and list flights
- `src/app/pages/book-flight` - Booking form for selected flight
- `src/app/pages/bookings` - User's booking history
- `src/app/pages/admin-flight-passengers` - Admin passenger details per flight
- `src/app/services/auth.service.ts` - Auth/session handling
- `src/app/services/flight.service.ts` - Flight data + search
- `src/app/services/booking.service.ts` - Booking persistence
- `src/app/guards/auth.guard.ts` - Route protection
- `src/app/guards/admin.guard.ts` - Admin-only route protection

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Test & Build

```bash
npm run test -- --watch=false
npm run build
```

## Current Demo Login

Choose `passenger` or `admin`, then use any valid email and any password with at least 4 characters.

## Backend Connection Plan (Spring Boot + MySQL)

When you are ready, we will replace mock services with real APIs.

Recommended backend endpoints:

- `POST /api/auth/login`
- `GET /api/flights`
- `GET /api/flights/search?from=&to=&departureDate=&passengers=`
- `POST /api/flights` (admin only)
- `DELETE /api/flights/{flightId}` (admin only)
- `POST /api/bookings`
- `GET /api/bookings/me`
- `GET /api/flights/{flightId}/passengers` (admin only)
- `GET /api/flights/{flightId}/passengers/count` (admin only)

### Frontend changes to connect backend

1. Add API base URL in environment config (for example `http://localhost:8080/api`).
2. In `auth.service.ts`, replace local login logic with `HttpClient.post` to `/auth/login`.
3. In `flight.service.ts`, replace in-memory data with `HttpClient.get` calls.
4. Add `HttpClient.post` and `HttpClient.delete` in `flight.service.ts` for admin add/delete APIs.
5. In `booking.service.ts`, replace localStorage with booking APIs (`/bookings/me`, `/flights/{id}/passengers`, `/count`).
6. Add HTTP interceptor for JWT token (`Authorization: Bearer <token>`).
7. Add role-aware route handling in Angular using token claims (`ROLE_PASSENGER`, `ROLE_ADMIN`).
8. Enable CORS in Spring Boot for Angular origin (`http://localhost:4200`).

### Suggested Spring Boot API contracts

Auth login response:

```json
{
  "token": "jwt-token",
  "email": "admin@example.com",
  "role": "ADMIN"
}
```

Add flight request:

```json
{
  "airline": "SkyJet Airways",
  "flightNumber": "SJ900",
  "from": "Delhi",
  "to": "Jaipur",
  "departureTime": "08:30",
  "arrivalTime": "09:25",
  "duration": "55m",
  "price": 3900,
  "availableSeats": 42
}
```

Passenger list item:

```json
{
  "bookingId": "2d430d5f-5e36-4c62-9f17-bf9c030ff7bd",
  "passengerName": "Piyush Sharma",
  "passengerAge": 29,
  "userEmail": "piyush@example.com",
  "travelDate": "2026-04-08",
  "seatPreference": "Window",
  "bookedAt": "2026-04-01T12:30:00Z"
}
```

### Spring Boot + MySQL setup checklist

1. Configure datasource in `application.yml`:
   - `spring.datasource.url=jdbc:mysql://localhost:3306/flight_booking`
   - `spring.datasource.username=<username>`
   - `spring.datasource.password=<password>`
2. Use JPA entities: `User`, `Flight`, `Booking` with relations:
   - `Booking` many-to-one `User`
   - `Booking` many-to-one `Flight`
3. Add Flyway or Liquibase migrations for schema versioning.
4. Add Spring Security with JWT and role-based authorization:
   - `hasRole('ADMIN')` for add/delete flights and passenger-list endpoints.
   - `hasRole('PASSENGER')` for own-bookings and booking creation.
5. Return DTOs (not raw entities) for API responses used by Angular.
6. Test CORS + token flow from Angular before production hardening.

### MySQL note

The Angular frontend does not connect to MySQL directly. It only talks to your Spring Boot APIs, and Spring Boot handles MySQL.

---

When you want, I can do the next phase: wire this frontend to your actual Spring Boot API contracts step-by-step.
