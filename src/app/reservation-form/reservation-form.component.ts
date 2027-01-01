import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HomeComponent } from '../home/home.component';
import { Reservation } from '../models/reservation';
import { ReservationService } from '../reservation/reservation.service';

@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule, HomeComponent],
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReservationFormComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly reservationService = inject(ReservationService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  readonly reservationForm: FormGroup = this.formBuilder.group({
    checkInDate: ['', Validators.required],
    checkOutDate: ['', Validators.required],
    guestName: ['', Validators.required],
    guestEmail: ['', [Validators.required, Validators.email]],
    roomNumber: ['', Validators.required],
  });

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    if (!id) return;

    this.reservationService.getReservation(id).subscribe((reservation) => {
      if (reservation) {
        this.reservationForm.patchValue(reservation);
      }
    });
  }

  onSubmit(): void {
    if (this.reservationForm.invalid) return;

    const id = this.activatedRoute.snapshot.paramMap.get('id');
    const reservation: Reservation = this.reservationForm.value;

    const request = id
      ? this.reservationService.updateReservation(id, reservation)
      : this.reservationService.addReservation(reservation);

    request.subscribe(() => this.router.navigate(['/list']));
  }
}
