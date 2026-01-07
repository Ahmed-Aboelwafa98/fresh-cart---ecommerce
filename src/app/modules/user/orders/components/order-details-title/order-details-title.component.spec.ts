import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderDetailsTitleComponent } from './order-details-title.component';

describe('OrderDetailsTitleComponent', () => {
  let component: OrderDetailsTitleComponent;
  let fixture: ComponentFixture<OrderDetailsTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderDetailsTitleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderDetailsTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
