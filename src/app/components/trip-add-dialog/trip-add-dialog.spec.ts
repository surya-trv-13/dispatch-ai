import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripAddDialog } from './trip-add-dialog';

describe('TripAddDialog', () => {
  let component: TripAddDialog;
  let fixture: ComponentFixture<TripAddDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripAddDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(TripAddDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
