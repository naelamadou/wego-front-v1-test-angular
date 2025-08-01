import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Shipment } from '../models/shipment.model';

@Injectable({
  providedIn: 'root'
})
export class ShipmentService {
  private apiUrl = 'http://localhost:8086/api/shipments';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Shipment[]> {
    return this.http.get<Shipment[]>(this.apiUrl);
  }

  getById(id: number): Observable<Shipment> {
    return this.http.get<Shipment>(`${this.apiUrl}/${id}`);
  }

  create(shipment: Shipment): Observable<Shipment> {
    return this.http.post<Shipment>(this.apiUrl, shipment);
  }

  update(id: number, shipment: Shipment): Observable<Shipment> {
    return this.http.put<Shipment>(`${this.apiUrl}/${id}`, shipment);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getByTrackingNumber(trackingNumber: string): Observable<Shipment> {
    return this.http.get<Shipment>(`${this.apiUrl}/tracking/${trackingNumber}`);
  }

  getBySenderId(senderId: number): Observable<Shipment[]> {
    return this.http.get<Shipment[]>(`${this.apiUrl}/sender/${senderId}`);
  }

  getByReceiverId(receiverId: number): Observable<Shipment[]> {
    return this.http.get<Shipment[]>(`${this.apiUrl}/receiver/${receiverId}`);
  }

  getByStatus(status: string): Observable<Shipment[]> {
    return this.http.get<Shipment[]>(`${this.apiUrl}/status/${status}`);
  }
}