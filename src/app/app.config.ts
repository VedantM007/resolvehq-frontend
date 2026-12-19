import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { authHttpInterceptorFn, provideAuth0 } from '@auth0/auth0-angular';

import { routes } from './app.routes';
import { environment } from '../environments/environment';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    provideAuth0({
      domain: environment.auth0.domain,
      clientId: environment.auth0.clientId,
      authorizationParams: environment.auth0.authorizationParams,
      httpInterceptor: {
      allowedList: [
      {
      uri: `${environment.apiUrl}/*`,
      tokenOptions: {
        authorizationParams: {
          audience: environment.auth0.authorizationParams.audience,
        },
      },
    },
  ],
},  
    }),

    provideHttpClient(
      withInterceptors([authHttpInterceptorFn]),
    ),
  ],
};