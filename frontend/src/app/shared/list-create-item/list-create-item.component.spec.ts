import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCreateItemComponent } from './list-create-item.component';

describe('ListCreateItemComponent', () => {
  let component: ListCreateItemComponent;
  let fixture: ComponentFixture<ListCreateItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListCreateItemComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListCreateItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('clears the field when Enter follows typing before change detection runs', async () => {
    const created: string[] = [];
    component.create.subscribe((value: string) => created.push(value));
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');

    input.value = 'New lesson';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    await fixture.whenStable();

    expect(created).toEqual(['New lesson']);
    expect(input.value).toBe('');
  });
});
