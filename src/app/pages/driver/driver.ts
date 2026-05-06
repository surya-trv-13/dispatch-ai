import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DriverAddDialog } from '../../components/driver-add-dialog/driver-add-dialog';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TableModule } from 'primeng/table';
import { FormStore } from '../../store/formStore';
import { constraintOptions } from '../../../utils/constants';
import { Option } from '../../../types/option';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-driver',
  imports: [ButtonModule, DialogModule, InputTextModule, CardModule, TableModule],
  templateUrl: './driver.html',
  styleUrl: './driver.css',
  providers: [DialogService],
})
export class Driver {
  ref: DynamicDialogRef | undefined | null;
  formStore: FormStore;
  types: Option[] = constraintOptions;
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

  removeDriver(event: Event, id: number) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: 'Do you want to delete this driver?',
      header: 'Delete Driver',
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
        this.formStore.removeDriver(id);
        this.messageService.add({
          severity: 'info',
          summary: 'Deleted',
          detail: 'Driver deleted',
        });
      },
      reject: () => {},
    });
  }

  openDialog() {
    this.ref = this.dialogService.open(DriverAddDialog, {
      header: 'Add Driver',
      width: '35%',
    });
  }

  editDriver(driver: any) {
    this.ref = this.dialogService.open(DriverAddDialog, {
      header: 'Edit Driver',
      width: '35%',
      data: {
        driver: driver,
      },
    });
  }
}
