import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Packetna } from './packetna';

describe('Packetna', () => {
  let component: Packetna;
  let fixture: ComponentFixture<Packetna>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Packetna]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Packetna);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
