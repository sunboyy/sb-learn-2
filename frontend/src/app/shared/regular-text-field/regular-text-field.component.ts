import {
  Component,
  HostBinding,
  Input,
  ViewEncapsulation,
  ChangeDetectionStrategy
} from '@angular/core';

@Component({
  selector: 'input[app-regular-text-field]',
  templateUrl: './regular-text-field.component.html',
  styleUrls: ['./regular-text-field.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class RegularTextFieldComponent {
  @HostBinding('class')
  elementClass = 'sbl-regular-text-field';

  @Input()
  @HostBinding('class.error')
  error = false;
}
