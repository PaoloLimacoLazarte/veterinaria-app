import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaVeterinarios } from './lista-veterinarios';

describe('ListaVeterinarios', () => {
  let component: ListaVeterinarios;
  let fixture: ComponentFixture<ListaVeterinarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaVeterinarios],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaVeterinarios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
