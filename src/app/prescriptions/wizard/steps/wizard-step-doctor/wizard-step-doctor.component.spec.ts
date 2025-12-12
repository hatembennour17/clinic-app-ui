import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WizardStepDoctorComponent } from './wizard-step-doctor.component';

describe('WizardStepDoctorComponent', () => {
  let component: WizardStepDoctorComponent;
  let fixture: ComponentFixture<WizardStepDoctorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WizardStepDoctorComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WizardStepDoctorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
