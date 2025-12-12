import { Routes } from '@angular/router';
import { PrescriptionsComponent } from './prescriptions.component';
import { WizardComponent } from './wizard/wizard.component';

export const prescriptionsRoutes: Routes = [
  { path: '', component: PrescriptionsComponent },
  { path: 'new', component: WizardComponent }
];
