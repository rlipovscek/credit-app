import { bootstrapApplication } from '@angular/platform-browser';


import { provideCore } from './app/core/core.providers';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { App } from './app/app';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideCore()
  ]
}).catch((err) => console.error(err));