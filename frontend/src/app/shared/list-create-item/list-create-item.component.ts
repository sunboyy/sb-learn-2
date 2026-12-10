import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { CreateButtonComponent } from '../create-button/create-button.component';
import { FormsModule } from '@angular/forms';
import { SmallLoadingComponent } from '../small-loading/small-loading.component';

@Component({
  selector: 'app-list-create-item',
  templateUrl: './list-create-item.component.html',
  styleUrls: ['./list-create-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CreateButtonComponent, FormsModule, SmallLoadingComponent]
})
export class ListCreateItemComponent {
  value = '';

  @Input()
  isLoading = false;

  @Output()
  create = new EventEmitter();

  onCreate(): void {
    if (this.value) {
      this.create.emit(this.value);
      this.value = '';
    }
  }
}
