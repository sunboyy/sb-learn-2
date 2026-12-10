import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-recallcard',
  templateUrl: './recallcard.component.html',
  styleUrls: ['./recallcard.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterOutlet]
})
export class RecallcardComponent {}
