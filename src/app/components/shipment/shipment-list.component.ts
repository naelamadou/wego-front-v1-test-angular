import { Component, OnInit } from '@angular/core';
import { Shipment } from '../../models/shipment.model';
import { ShipmentService } from '../../services/shipment.service';

@Component({
  selector: 'app-shipment-list',
  templateUrl: './shipment-list.component.html',
  styleUrls: ['./shipment-list.component.css']
})
export class ShipmentListComponent implements OnInit {
  shipments: Shipment[] = [];
  loading = false;
  error = '';

  constructor(private shipmentService: ShipmentService) { }

  ngOnInit(): void {
    this.loadShipments();
  }

  loadShipments(): void {
    this.loading = true;
    this.shipmentService.getAll().subscribe({
      next: (data) => {
        this.shipments = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error loading shipments: ' + err.message;
        this.loading = false;
      }
    });
  }

  deleteShipment(id: number): void {
    if (confirm('Are you sure you want to delete this shipment?')) {
      this.shipmentService.delete(id).subscribe({
        next: () => {
          this.shipments = this.shipments.filter(shipment => shipment.id !== id);
        },
        error: (err) => {
          this.error = 'Error deleting shipment: ' + err.message;
        }
      });
    }
  }
}