import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormStore } from '../../store/formStore';
import { TooltipModule } from 'primeng/tooltip';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Option } from '../../../types/option';
import { priorityOptions, vehicleTypeOptions } from '../../../utils/constants';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-trip-add-dialog',
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    SelectModule,
    TooltipModule,
    InputNumberModule,
    ConfirmDialogModule,
    ToastModule,
  ],
  templateUrl: './trip-add-dialog.html',
  styleUrl: './trip-add-dialog.css',
})
export class TripAddDialog {
  tripForm: FormGroup;
  formStore: FormStore;
  vehicleTypes: Option[] = vehicleTypeOptions;
  priorityOptions: Option[] = priorityOptions;

  constructor(
    private fb: FormBuilder,
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    formStore: FormStore,
  ) {
    this.tripForm = this.fb.group({
      from: ['', [Validators.required, Validators.maxLength(100), Validators.minLength(3)]],
      to: ['', [Validators.required, Validators.maxLength(100), Validators.minLength(3)]],
      duration: ['', [Validators.required, Validators.min(1), Validators.max(1440)]],
      priority: ['', Validators.required],
      requiresVehicle: ['', Validators.required],
      zone: ['', Validators.required],
    });
    this.formStore = formStore;

    if (this.config.data && this.config.data.trip) {
      console.log('Editing trip:', this.config.data.trip);
      const trip = this.config.data.trip;
      this.tripForm.patchValue({
        from: trip.from,
        to: trip.to,
        duration: trip.duration,
        priority: priorityOptions.filter((priority) => priority.value === trip.priority)[0],
        requiresVehicle: vehicleTypeOptions.filter(
          (vehicle) => vehicle.value === trip.requiresVehicle,
        )[0],
        zone: trip.zone,
      });
    }
  }

  onSubmit() {
    if (this.tripForm.invalid) {
      this.tripForm.markAllAsTouched();
      return;
    }

    let id;
    if (this.config.data && this.config.data.trip) {
      id = this.config.data.trip.id;
    }

    this.formStore.setTripFormData({
      id: id,
      from: this.tripForm.value.from,
      to: this.tripForm.value.to,
      duration: this.tripForm.value.duration,
      priority: this.tripForm.value.priority.value,
      requiresVehicle: this.tripForm.value.requiresVehicle.value,
      zone: this.tripForm.value.zone,
    });

    this.ref.close(this.tripForm.value);
  }

  cancelDialog() {
    this.ref.close();
  }
}
