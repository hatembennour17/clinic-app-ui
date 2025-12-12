import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WizardStepSummaryComponent } from './wizard-step-summary.component';

describe('WizardStepSummaryComponent', () => {
  let component: WizardStepSummaryComponent;
  let fixture: ComponentFixture<WizardStepSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WizardStepSummaryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WizardStepSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
