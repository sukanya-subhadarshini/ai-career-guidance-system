import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CareerRecommendationComponent } from './career-recommendation.component';

describe('CareerRecommendationComponent', () => {
  let component: CareerRecommendationComponent;
  let fixture: ComponentFixture<CareerRecommendationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CareerRecommendationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CareerRecommendationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
