import { Injectable, signal } from '@angular/core';
import { Constraints } from '../../types/constraints';
import { Driver } from '../../types/drivers';
import { Trip } from '../../types/trip';

@Injectable({
  providedIn: 'root',
})
export class FormStore {
  driverFormData = signal<Driver[] | null>(null);
  tripFormData = signal<Trip[] | null>(null);

  setDriverFormData(data: Driver) {
    if (!data.id) {
      const idCount = this.driverFormData() ? this.driverFormData()!.length + 1 : 1;
      data.id = idCount;
    }
    const index = this.driverFormData()
      ? this.driverFormData()!.findIndex((driver) => driver.id === data.id)
      : -1;
    if (index !== -1) {
      const updatedDrivers = [...(this.driverFormData() || [])];
      updatedDrivers[index] = data;
      this.driverFormData.set(updatedDrivers);
      return;
    }

    this.driverFormData.set([...(this.driverFormData() || []), data]);
  }

  setTripFormData(data: Trip) {
    if (!data.id) {
      const idCount = this.tripFormData() ? this.tripFormData()!.length + 1 : 1;
      let id = 'T-' + idCount.toString().padStart(3, '0');
      data.id = id;
    }

    const index = this.tripFormData()
      ? this.tripFormData()!.findIndex((trip) => trip.id === data.id)
      : -1;
    if (index !== -1) {
      const updatedTrips = [...(this.tripFormData() || [])];
      updatedTrips[index] = data;
      this.tripFormData.set(updatedTrips);
      return;
    }

    this.tripFormData.set([...(this.tripFormData() || []), data]);
  }

  removeDriver(id: number) {
    const currentData = this.driverFormData();
    if (currentData) {
      this.driverFormData.set(currentData.filter((driver) => driver.id !== id));
    }
  }

  removeTrip(id: string) {
    const currentData = this.tripFormData();
    if (currentData) {
      this.tripFormData.set(currentData.filter((trip) => trip.id !== id));
    }
  }
}
