import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuspectDetailsComponent } from './suspect-details.component';

describe('SuspectDetailsComponent', () => {
  let component: SuspectDetailsComponent;
  let fixture: ComponentFixture<SuspectDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuspectDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SuspectDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
