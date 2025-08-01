import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';

import { AppComponent } from './app.component';
import { UserListComponent } from "./components/user/user-list.component";
import { OrderListComponent } from "./components/order/order-list.component";
import { ShipmentListComponent } from "./components/shipment/shipment-list.component";
import { HomeComponent } from './components/home/home.component';
import { UserFormComponent } from './components/user/user-form/user-form.component';
import {KeycloakInitService} from "./services/keycloak.service";
// <-- nouveau service

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'users', component: UserListComponent },
  { path: 'orders', component: OrderListComponent },
  { path: 'shipments', component: ShipmentListComponent },
  { path: 'users/new', component: UserFormComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  declarations: [
    AppComponent,
    UserListComponent,
    OrderListComponent,
    ShipmentListComponent,
    HomeComponent,
    UserFormComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    KeycloakAngularModule // <-- ajouter ce module
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: (keycloak: KeycloakInitService) => keycloak.init(),
      multi: true,
      deps: [KeycloakInitService]
    },
    KeycloakService
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
