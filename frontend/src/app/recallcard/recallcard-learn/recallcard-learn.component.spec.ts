import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { RecallcardLearnComponent } from './recallcard-learn.component';

describe('RecallcardLearnComponent', () => {
  let component: RecallcardLearnComponent;
  let fixture: ComponentFixture<RecallcardLearnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecallcardLearnComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideTranslateService()
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RecallcardLearnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
