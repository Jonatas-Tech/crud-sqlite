import { TestBed } from '@angular/core/testing';

import { SQLite } from './sqlite.service';

describe('SQLite', () => {
  let service: SQLite;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SQLite);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
