import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaDuenos } from './lista-duenos';

describe('ListaDuenos', () => {
  let component: ListaDuenos;
  let fixture: ComponentFixture<ListaDuenos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaDuenos],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaDuenos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
