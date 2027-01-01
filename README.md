# Hotel App

A hotel reservation management web application built with Angular 22, TypeScript, and Bootstrap 5. It allows users to create, view, edit, and delete hotel reservations.

## Technologies Used

- **Angular 22** (`@angular/core`, `@angular/router`, `@angular/forms`, `@angular/animations`), standalone components, zoneless change detection
- **TypeScript** (`~6.0.3`)
- **Bootstrap 5** (`^5.3.3`)
- **RxJS** (`~7.8.0`)
- **Jasmine & Karma** (unit testing)

## Project Structure

- `src/app/app.config.ts` — application providers (router, HTTP client, zoneless change detection)
- `src/app/app.routes.ts` — routes; the form and list pages are loaded lazily
- `src/app/home/` — Home page component
- `src/app/reservation/` — `ReservationService`
- `src/app/reservation-form/` — Form component for creating and editing reservations
- `src/app/reservation-list/` — List component for viewing and managing reservations
- `src/app/models/` — `Reservation` data model

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/`.
   The app talks to a reservation API at `http://localhost:3000` (a `json-server` instance works), so start that first or the list stays empty.
3. Run unit tests:
   ```bash
   npm test
   ```
