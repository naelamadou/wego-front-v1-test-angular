export interface Vehicle {
  id?: number;
  vehicleNumber: string;
  type: string;
  make?: string;
  model?: string;
  year?: number;
  capacity?: number;
  licensePlate: string;
  status: string;
  driverId?: number;
  lastMaintenanceDate?: Date;
  nextMaintenanceDate?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}