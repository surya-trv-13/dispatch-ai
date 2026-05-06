import { Component, inject } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { FormStore } from '../../store/formStore';
import { TripAddDialog } from '../../components/trip-add-dialog/trip-add-dialog';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { Option } from '../../../types/option';
import { priorityOptions, vehicleTypeOptions } from '../../../utils/constants';
import { MessageService, ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-trips',
  imports: [ButtonModule, DialogModule, InputTextModule, CardModule],
  templateUrl: './trips.html',
  styleUrl: './trips.css',
  providers: [DialogService],
})
export class Trips {
  ref: DynamicDialogRef | undefined | null;
  formStore: FormStore;
  vehicleTypes: Option[] = vehicleTypeOptions;
  priorityOptions: Option[] = priorityOptions;
  private messageService: MessageService;
  private confirmationService: ConfirmationService;

  constructor(
    private dialogService: DialogService,
    formStore: FormStore,
    messageService: MessageService,
    confirmationService: ConfirmationService,
  ) {
    this.formStore = formStore;
    this.messageService = messageService;
    this.confirmationService = confirmationService;
  }

  openDialog() {
    this.ref = this.dialogService.open(TripAddDialog, {
      header: 'Add Delivery Trip',
      width: '35%',
    });
    if (this.ref) {
      this.ref.onClose.subscribe((data) => {
        if (data) {
          this.messageService.add({
            severity: 'success',
            summary: 'Saved',
            detail: `Trip Saved`,
          });
        }
      });
    }
  }

  editTrip(trip: any) {
    this.ref = this.dialogService.open(TripAddDialog, {
      header: 'Edit Delivery Trip',
      width: '35%',
      data: {
        trip: trip,
      },
    });
    if (this.ref) {
      this.ref.onClose.subscribe((data) => {
        if (data) {
          if (data) {
            this.messageService.add({
              severity: 'info',
              summary: 'Updated',
              detail: `Trip Updated`,
            });
          }
        }
      });
    }
  }

  removeTrip(event: Event, id: string) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: `Do you want to delete trip ${id}?`,
      header: 'Delete',
      icon: 'pi pi-info-circle',
      rejectLabel: 'Cancel',
      rejectButtonProps: {
        label: 'Cancel',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Delete',
        severity: 'danger',
      },

      accept: () => {
        this.formStore.removeTrip(id);
        this.messageService.add({
          severity: 'info',
          summary: 'Deleted',
          detail: 'Trip deleted',
        });
      },
      reject: () => {},
    });
  }
}
