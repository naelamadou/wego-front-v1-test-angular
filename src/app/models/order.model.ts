export interface Order {
  id?: number;
  orderNumber: string;
  customerId: number;
  shipmentId: number;
  status: string;
  totalAmount?: number;
  paymentMethod?: string;
  paymentStatus: string;
  orderDate: Date;
  specialRequirements?: string;
  createdAt?: Date;
  updatedAt?: Date;
}