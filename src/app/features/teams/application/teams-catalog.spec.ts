import { TestBed } from '@angular/core/testing';
import { TeamsCatalog } from './teams-catalog';

describe('TeamsCatalog', () => {
  let service: TeamsCatalog;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TeamsCatalog);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
