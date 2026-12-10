import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { of } from 'rxjs';
import { VerticalListComponent, VerticalListHandler } from './vertical-list.component';

describe('VerticalListComponent', () => {
  let component: VerticalListComponent;
  let fixture: ComponentFixture<VerticalListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerticalListComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideTranslateService()
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VerticalListComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('handler', {
      verticalListGetItems: () => [],
      verticalListGetLabelAtIndex: () => of(''),
      verticalListOnClickItemAtIndex: () => {},
      verticalListIsItemSelectedAtIndex: () => false
    } satisfies VerticalListHandler);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
