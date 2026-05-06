import { Option } from '../types/option';

export const constraintOptions: Option[] = [
  { label: 'Max Hours/Day', value: 'max_hours_per_day' },
  { label: 'Earliest Start', value: 'earliest_start' },
  { label: 'Latest End', value: 'latest_end' },
  { label: 'Max Trips/ Day', value: 'max_trips_per_day' },
  { label: 'Avoid Zone', value: 'avoid_zone' },
  { label: 'Preferred Zone', value: 'preferred_zone' },
  { label: 'Break After N Trips', value: 'break_after_n_trips' },
  { label: 'Vehicle Type', value: 'vehicle_type' },
];

export const vehicleTypeOptions: Option[] = [
  { label: 'Any', value: '' },
  { label: 'Van', value: 'van' },
  { label: 'Truck', value: 'truck' },
  { label: 'Bike', value: 'bike' },
];

export const priorityOptions: Option[] = [
  { label: 'Low', value: 'Low' },
  { label: 'Medium', value: 'Medium' },
  { label: 'High', value: 'High' },
];
