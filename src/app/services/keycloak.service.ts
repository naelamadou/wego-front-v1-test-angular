import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';

@Injectable({
    providedIn: 'root'
})
export class KeycloakInitService {
    constructor(private keycloak: KeycloakService) {}

    init(): () => Promise<boolean> {
        return () =>
            this.keycloak.init({
                config: {
                    url: 'http://localhost:8087', // port personnalisé
                    realm: 'myrealm',
                    clientId: 'angular-client'
                },
                initOptions: {
                    onLoad: 'login-required',
                    checkLoginIframe: false
                }
            });
    }
}
