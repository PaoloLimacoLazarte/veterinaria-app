import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDueno } from './form-dueno';

describe('FormDueno', () => {
  let component: FormDueno;
  let fixture: ComponentFixture<FormDueno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDueno],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDueno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
