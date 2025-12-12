import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WizardStepVitaminsComponent } from './wizard-step-vitamins.component';

describe('WizardStepVitaminsComponent', () => {
  let component: WizardStepVitaminsComponent;
  let fixture: ComponentFixture<WizardStepVitaminsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WizardStepVitaminsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WizardStepVitaminsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
