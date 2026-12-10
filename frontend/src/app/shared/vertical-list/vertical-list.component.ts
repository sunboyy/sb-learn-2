import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { ListButtonItemComponent } from '../list-button-item/list-button-item.component';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-vertical-list',
  templateUrl: './vertical-list.component.html',
  styleUrls: ['./vertical-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ListButtonItemComponent, AsyncPipe]
})
export class VerticalListComponent {
  @Input()
  name?: string;

  @Input({ required: true })
  handler!: VerticalListHandler;
}

export interface VerticalListHandler {
  verticalListGetItems(verticalList: VerticalListComponent): any[];
  verticalListGetLabelAtIndex(
    verticalList: VerticalListComponent,
    index: number
  ): Observable<string>;
  verticalListGetIconAtIndex?(verticalList: VerticalListComponent, index: number): string;
  verticalListOnClickItemAtIndex(verticalList: VerticalListComponent, index: number): void;
  verticalListIsItemSelectedAtIndex(verticalList: VerticalListComponent, index: number): boolean;
}
