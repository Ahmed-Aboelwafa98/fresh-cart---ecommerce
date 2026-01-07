import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryBrandTitleComponent } from './category-brand-title.component';

describe('CategoryBrandTitleComponent', () => {
  let component: CategoryBrandTitleComponent;
  let fixture: ComponentFixture<CategoryBrandTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryBrandTitleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryBrandTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
