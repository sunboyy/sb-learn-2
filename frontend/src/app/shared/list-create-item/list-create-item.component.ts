import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { CreateButtonComponent } from '../create-button/create-button.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SmallLoadingComponent } from '../small-loading/small-loading.component';

@Component({
  selector: 'app-list-create-item',
  templateUrl: './list-create-item.component.html',
  styleUrls: ['./list-create-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CreateButtonComponent, ReactiveFormsModule, SmallLoadingComponent]
})
export class ListCreateItemComponent {
  value = new FormControl('', { nonNullable: true });

  @Input()
  isLoading = false;

  @Output()
  create = new EventEmitter();

  onCreate(): void {
    if (this.value.value) {
      this.create.emit(this.value.value);
      this.value.setValue('');
    }
  }
}
