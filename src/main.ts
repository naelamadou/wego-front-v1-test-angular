import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import keycloak from "./app/services/keycloak.service";

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));

keycloak.init({ onLoad: 'login-required' }).then((authenticated: any) => {
    if (authenticated) {
        platformBrowserDynamic().bootstrapModule(AppModule)
            .catch(err => console.error(err));
    } else {
        window.location.reload();
    }
});