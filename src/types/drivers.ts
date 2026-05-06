import { Constraints } from './constraints';

export interface Driver {
  id: number;
  name: string;
  constraints: Constraints[];
}
