import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'prescriptions',
    pathMatch: 'full'
  },
  {
    path: 'prescriptions',
    loadChildren: () =>
      import('./prescriptions/prescriptions.routes')
        .then(m => m.prescriptionsRoutes)
  }
];
