import { TestBed } from '@angular/core/testing';

import { ServicePacket } from './service-packet';

describe('ServicePacket', () => {
  let service: ServicePacket;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicePacket);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
