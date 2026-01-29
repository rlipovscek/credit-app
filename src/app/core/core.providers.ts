import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { API_BASE_URL, apiConfig } from './config/api.config';

export function provideCore(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideHttpClient(
      withInterceptorsFromDi()
    ),
    {
      provide: API_BASE_URL,
      useValue: apiConfig.baseUrl
    }
  ]);
}
