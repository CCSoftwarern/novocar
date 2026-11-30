import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TEST_PROVIDERS } from '../testing/test-providers';
import { CorpoComponent } from './corpo.component';

describe('CorpoComponent', () => {
  let component: CorpoComponent;
  let fixture: ComponentFixture<CorpoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CorpoComponent],
      providers: [...TEST_PROVIDERS]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CorpoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
