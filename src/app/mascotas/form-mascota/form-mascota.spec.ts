import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormMascota } from './form-mascota';

describe('FormMascota', () => {
  let component: FormMascota;
  let fixture: ComponentFixture<FormMascota>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormMascota],
    }).compileComponents();

    fixture = TestBed.createComponent(FormMascota);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
