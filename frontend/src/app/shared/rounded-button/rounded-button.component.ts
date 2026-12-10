import {
  Component,
  HostBinding,
  Input,
  ViewEncapsulation,
  ChangeDetectionStrategy
} from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'button[app-rounded-button]',
  templateUrl: './rounded-button.component.html',
  styleUrls: ['./rounded-button.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [NgStyle]
})
export class RoundedButtonComponent {
  @Input()
  dark = false;

  @HostBinding('class')
  elementClass = 'sbl-button-wrapper';
}
