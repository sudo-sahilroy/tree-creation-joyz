import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeGenerateComponent } from './tree-generate.component';

describe('TreeGenerateComponent', () => {
  let component: TreeGenerateComponent;
  let fixture: ComponentFixture<TreeGenerateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TreeGenerateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TreeGenerateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
