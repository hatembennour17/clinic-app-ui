import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-wizard-step-vitamins',
  standalone: true,
  templateUrl: './wizard-step-vitamins.component.html',
  styleUrls: ['./wizard-step-vitamins.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatListModule
  ]
})
export class WizardStepVitaminsComponent {

  vitamins: any[] = []; // load from API or parent
  items: any[] = [];

  selectedVitaminId: number | null = null;
  dosage = '';
  duration = '';

  addItem() {
    const selected = this.vitamins.find(v => v.vitaminId === this.selectedVitaminId);
    if (!selected) return;

    this.items.push({
      vitaminId: selected.vitaminId,
      vitaminName: selected.name,
      dosage: this.dosage,
      duration: this.duration
    });

    // Reset form
    this.selectedVitaminId = null;
    this.dosage = '';
    this.duration = '';
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }
}
