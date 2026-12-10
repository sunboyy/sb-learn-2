import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { RandomcardsComponent } from './randomcards.component';

describe('RandomcardsComponent', () => {
  let component: RandomcardsComponent;
  let fixture: ComponentFixture<RandomcardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RandomcardsComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideTranslateService()
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RandomcardsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('cards', [
      { id: 1, word: 'cat', meaning: 'แมว' },
      { id: 2, word: 'dog', meaning: 'หมา' }
    ]);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
