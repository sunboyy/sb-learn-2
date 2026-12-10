import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { RecallcardLessonComponent } from './recallcard-lesson.component';

describe('RecallcardLessonComponent', () => {
  let component: RecallcardLessonComponent;
  let fixture: ComponentFixture<RecallcardLessonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecallcardLessonComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideTranslateService()
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RecallcardLessonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
