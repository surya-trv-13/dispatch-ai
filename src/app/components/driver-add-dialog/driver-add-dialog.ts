import { Component } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { FormStore } from '../../store/formStore';
import { Option } from '../../../types/option';
import { constraintOptions } from '../../../utils/constants';

@Component({
  selector: 'app-driver-add-dialog',
  imports: [ReactiveFormsModule, ButtonModule, DialogModule, InputTextModule, SelectModule],
  templateUrl: './driver-add-dialog.html',
  styleUrl: './driver-add-dialog.css',
})
export class DriverAddDialog {
  driverForm: FormGroup;
  constraintsGroupForm: FormGroup;
  formStore: FormStore;
  types: Option[] = constraintOptions;

  constructor(
    private fb: FormBuilder,
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    formStore: FormStore,
  ) {
    this.driverForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100), Validators.minLength(3)]],
      constraints: this.fb.array([], this.minConstraintValidator(1)),
    });
    this.formStore = formStore;

    this.constraintsGroupForm = this.fb.group(
      {
        type: ['', Validators.required],
        value: ['', Validators.required],
        priority: ['soft', Validators.required],
      },
      { validators: this.customConstraintValidator() },
    );

    if (this.config.data && this.config.data.driver) {
      console.log('Editing driver:', this.config.data.driver);
      const driver = this.config.data.driver;
      this.driverForm.patchValue({
        name: driver.name,
      });
      if (driver.constraints) {
        driver.constraints.forEach((constraint: any) => {
          this.constraints.push(
            this.fb.group({
              type: constraint.type,
              value: constraint.value,
              priority: constraint.priority,
            }),
          );
        });
      }
    }
  }

  get constraints() {
    return this.driverForm.get('constraints') as FormArray;
  }

  selectPriority(priority: string) {
    this.constraintsGroupForm.patchValue({ priority });
  }

  addConstraint() {
    if (this.constraintsGroupForm.invalid) {
      this.constraintsGroupForm.markAllAsTouched();
      return;
    }
    this.constraints.push(
      this.fb.group({
        type: this.constraintsGroupForm.value.type?.value,
        value: this.constraintsGroupForm.value.value,
        priority: this.constraintsGroupForm.value.priority,
      }),
    );
    this.constraintsGroupForm.reset();
  }

  removeConstraint(index: number) {
    this.constraints.removeAt(index);
  }

  onSubmit() {
    if (this.driverForm.invalid) {
      this.driverForm.markAllAsTouched();
      return;
    }
    let id;
    if (this.config.data && this.config.data.driver) {
      id = this.config.data.driver.id;
    }

    this.formStore.setDriverFormData({
      id: id,
      name: this.driverForm.value.name,
      constraints: this.driverForm.value.constraints,
    });
    this.ref.close(this.driverForm.value);
  }

  cancelDialog() {
    this.ref.close();
  }

  minConstraintValidator(min: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      const array = control as FormArray;
      return array.length >= min ? null : { minConstraint: true };
    };
  }

  customConstraintValidator(): ValidationErrors | null {
    return (group: AbstractControl): ValidationErrors | null => {
      const type = group.get('type')?.value?.value;
      const value = group.get('value')?.value;
      console.log('Validating constraint - Type:', type, 'Value:', value);

      if (!type) return null;
      switch (type) {
        case 'max_hours_per_day':
        case 'max_trips_per_day':
        case 'break_after_n_trips':
          return !value || isNaN(value) || value < 1 || value > 24
            ? { invalidConstraint: 'Value must be a number' }
            : null;

        case 'earliest_start':
        case 'latest_end':
          return !value ? { invalidConstraint: 'Value must be a time' } : null;
        case 'avoid_zone':
        case 'preferred_zone':
          return !value ? { invalidConstraint: 'Value must be a zone' } : null;
        case 'vehicle_type':
          return !value ? { invalidConstraint: 'Value must be a vehicle type' } : null;
        default:
          return null;
      }
    };
  }
}
