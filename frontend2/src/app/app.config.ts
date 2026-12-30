import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { API_BASE_URL } from './config/api-base-url';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: API_BASE_URL, useValue: '/api' },
  ]
};
