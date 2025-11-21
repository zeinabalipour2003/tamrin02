import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aboutepage } from './aboutepage';

describe('Aboutepage', () => {
  let component: Aboutepage;
  let fixture: ComponentFixture<Aboutepage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aboutepage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Aboutepage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
