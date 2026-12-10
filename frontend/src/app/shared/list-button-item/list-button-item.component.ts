import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-list-button-item',
  templateUrl: './list-button-item.component.html',
  styleUrls: ['./list-button-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager
})
export class ListButtonItemComponent {
  @Input()
  selected = false;

  @Input()
  icon?: string;
}
