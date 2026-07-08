import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormVeterinario } from './form-veterinario';

describe('FormVeterinario', () => {
  let component: FormVeterinario;
  let fixture: ComponentFixture<FormVeterinario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormVeterinario],
    }).compileComponents();

    fixture = TestBed.createComponent(FormVeterinario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
