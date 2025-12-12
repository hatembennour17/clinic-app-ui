import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prescriptions',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './prescriptions.component.html',
  styleUrls: ['./prescriptions.component.scss']
})
export class PrescriptionsComponent implements OnInit {

  http = inject(HttpClient);

  displayedColumns = ['id', 'doctor', 'patient', 'created', 'actions'];
  dataSource: any[] = [];

  ngOnInit() {
    this.loadPrescriptions();
  }

  loadPrescriptions() {
    this.http.get<any[]>('http://localhost:5199/api/prescriptions')
      .subscribe({
        next: (res) => this.dataSource = res,
        error: (err) => console.error(err)
      });
  }
}
