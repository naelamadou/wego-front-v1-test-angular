export interface Shipment {
  id?: number;
  trackingNumber: string;
  senderId: number;
  receiverId: number;
  originAddress: string;
  destinationAddress: string;
  weight?: number;
  dimensions?: string;
  description?: string;
  status: string;
  scheduledPickupDate?: Date;
  actualPickupDate?: Date;
  estimatedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  shippingCost?: number;
  specialInstructions?: string;
  createdAt?: Date;
  updatedAt?: Date;
}