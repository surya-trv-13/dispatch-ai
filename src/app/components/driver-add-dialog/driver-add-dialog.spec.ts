import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverAddDialog } from './driver-add-dialog';

describe('DriverAddDialog', () => {
  let component: DriverAddDialog;
  let fixture: ComponentFixture<DriverAddDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriverAddDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(DriverAddDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
