# Hotel App

A hotel reservation management web application built with Angular 18, TypeScript, and Bootstrap 5. It allows users to create, view, edit, and delete hotel reservations.

## Technologies Used

- **Angular 18** (`@angular/core`, `@angular/router`, `@angular/forms`, `@angular/animations`)
- **TypeScript** (`~5.5.2`)
- **Bootstrap 5** (`^5.3.3`)
- **RxJS** (`~7.8.0`)
- **Jasmine & Karma** (unit testing)

## Project Structure

- `src/app/home/` — Home page component and module
- `src/app/reservation/` — Reservation module and `ReservationService`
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
3. Run unit tests:
   ```bash
   npm test
   ```
