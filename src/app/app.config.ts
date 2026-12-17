import { ApplicationConfig } from '@angular/core';
import { API_PORT } from './services/api-port';
import { FakeApiService } from './services/fake-api.service';

/** Replace FakeApiService here with the SAP/Spartacus API adapter when it is ready. */
export const appConfig: ApplicationConfig = {
  providers: [{ provide: API_PORT, useExisting: FakeApiService }]
};
