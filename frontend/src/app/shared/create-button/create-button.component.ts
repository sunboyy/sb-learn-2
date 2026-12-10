import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-create-button',
  templateUrl: './create-button.component.html',
  styleUrls: ['./create-button.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager
})
export class CreateButtonComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
