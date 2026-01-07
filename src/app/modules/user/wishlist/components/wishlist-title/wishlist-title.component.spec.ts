import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WishlistTitleComponent } from './wishlist-title.component';

describe('WishlistTitleComponent', () => {
  let component: WishlistTitleComponent;
  let fixture: ComponentFixture<WishlistTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WishlistTitleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WishlistTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
