import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDeatialsComponent } from './product-deatials.component';

describe('ProductDeatialsComponent', () => {
  let component: ProductDeatialsComponent;
  let fixture: ComponentFixture<ProductDeatialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDeatialsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDeatialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
