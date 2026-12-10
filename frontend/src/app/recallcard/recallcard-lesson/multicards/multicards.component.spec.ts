import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { MulticardsComponent } from './multicards.component';

describe('MulticardsComponent', () => {
  let component: MulticardsComponent;
  let fixture: ComponentFixture<MulticardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MulticardsComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideTranslateService()
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MulticardsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('inputCards', [
      { id: 1, word: 'cat', meaning: 'แมว' },
      { id: 2, word: 'dog', meaning: 'หมา' }
    ]);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
