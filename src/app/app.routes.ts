import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: '',
    redirectTo: 'creditos',
    pathMatch: 'full'
},
{
    path: 'creditos',
    loadChildren: () =>
        import('./features/credito/credito.routes').then((m) => m.creditoRoutes)
},
{
    path: '**',
    redirectTo: 'creditos'
}];
