import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

// Angular Material
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

interface PrescriptionItemVm {
  vitaminId: number | null;
  vitaminName?: string;
  dosage: string;
  duration: string;
}

@Component({
  selector: 'app-wizard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    // material
    MatStepperModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatListModule,
    MatSnackBarModule
  ],
  templateUrl: './wizard.component.html',
  styleUrls: ['./wizard.component.scss']
})
export class WizardComponent implements OnInit {

  // step data
  doctors: any[] = [];
  patients: any[] = [];
  vitamins: any[] = [];

  // wizard state
  doctorId: number | null = null;
  patientId: number | null = null;
  notes: string = '';

  newItem: PrescriptionItemVm = {
    vitaminId: null,
    dosage: '',
    duration: ''
  };

  items: PrescriptionItemVm[] = [];

  readonly apiBase = 'http://localhost:5199/api';

  constructor(
    private http: HttpClient,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadDoctors();
    this.loadPatients();
    this.loadVitamins();
  }

  // ---------- load dropdown data ----------

  loadDoctors() {
    this.http.get<any[]>(`${this.apiBase}/doctors`)
      .subscribe({
        next: res => this.doctors = res,
        error: err => console.error('Error loading doctors', err)
      });
  }

  loadPatients() {
    this.http.get<any[]>(`${this.apiBase}/patients`)
      .subscribe({
        next: res => this.patients = res,
        error: err => console.error('Error loading patients', err)
      });
  }

  loadVitamins() {
    this.http.get<any[]>(`${this.apiBase}/vitamins`)
      .subscribe({
        next: res => this.vitamins = res,
        error: err => console.error('Error loading vitamins', err)
      });
  }

  // ---------- vitamins step ----------

  addItem() {
    if (!this.newItem.vitaminId || !this.newItem.dosage || !this.newItem.duration) {
      this.snack.open('Please fill vitamin, dosage and duration', 'OK', { duration: 2500 });
      return;
    }

    const vitamin = this.vitamins.find(v => v.vitaminId === this.newItem.vitaminId);
    this.items.push({
      vitaminId: this.newItem.vitaminId,
      vitaminName: vitamin?.name ?? '',
      dosage: this.newItem.dosage,
      duration: this.newItem.duration
    });

    // reset
    this.newItem = { vitaminId: null, dosage: '', duration: '' };
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }

  // ---------- summary & submit ----------

  get selectedDoctor() {
    return this.doctors.find(d => d.doctorId === this.doctorId);
  }

  get selectedPatient() {
    return this.patients.find(p => p.patientId === this.patientId);
  }

  submit() {
    if (!this.doctorId || !this.patientId || this.items.length === 0) {
      this.snack.open('Doctor, patient and at least one vitamin are required', 'OK', { duration: 3000 });
      return;
    }

    // 1) create prescription
    this.http.post<{ prescriptionId: number }>(`${this.apiBase}/prescriptions`, {
      doctorId: this.doctorId,
      patientId: this.patientId,
      notes: this.notes
    }).subscribe({
      next: res => {
        const prescriptionId = res.prescriptionId;

        // 2) create items
        const calls = this.items.map(i =>
          this.http.post(`${this.apiBase}/prescriptionitems`, {
            prescriptionId,
            vitaminId: i.vitaminId,
            dosage: i.dosage,
            duration: i.duration
          })
        );

        // execute all item posts
        Promise.all(calls.map(c => c.toPromise()))
          .then(() => {
            this.snack.open('Prescription created', 'OK', { duration: 3000 });
            this.router.navigate(['/prescriptions']);
          })
          .catch(err => {
            console.error(err);
            this.snack.open('Failed to save some items', 'OK', { duration: 4000 });
          });
      },
      error: err => {
        console.error(err);
        this.snack.open('Failed to create prescription', 'OK', { duration: 4000 });
      }
    });
  }
}
