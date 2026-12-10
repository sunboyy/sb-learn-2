import { Component, HostBinding, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'input[app-rounded-text-field]',
  templateUrl: './rounded-text-field.component.html',
  styleUrls: ['./rounded-text-field.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class RoundedTextFieldComponent {
  @HostBinding('class')
  elementClass = 'sbl-rounded-text-field';
}
