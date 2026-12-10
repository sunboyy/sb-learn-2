import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-header-text',
  templateUrl: './header-text.component.html',
  styleUrls: ['./header-text.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager
})
export class HeaderTextComponent {
  @Input()
  icon?: string;
}
