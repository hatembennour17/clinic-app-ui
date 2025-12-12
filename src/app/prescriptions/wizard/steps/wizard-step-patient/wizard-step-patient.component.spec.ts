import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WizardStepPatientComponent } from './wizard-step-patient.component';

describe('WizardStepPatientComponent', () => {
  let component: WizardStepPatientComponent;
  let fixture: ComponentFixture<WizardStepPatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WizardStepPatientComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WizardStepPatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
