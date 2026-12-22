import { ViewportScroller } from '@angular/common';
import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // anchorScrolling: los enlaces con fragment (#proyectos) saltan a esa sección.
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
    // Angular no usa el scroll-padding-top del CSS: aquí se dejan los mismos 5rem para la barra fija.
    provideAppInitializer(() => inject(ViewportScroller).setOffset([0, 80]))
  ]
};
