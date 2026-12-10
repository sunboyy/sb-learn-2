import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editable-text',
  templateUrl: './editable-text.component.html',
  styleUrls: ['./editable-text.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormsModule]
})
export class EditableTextComponent {
  @Input()
  text: string;

  @Output()
  edit = new EventEmitter();

  isEditing = false;
  editValue = '';

  onStartEdit(): void {
    this.isEditing = true;
    this.editValue = this.text;
  }

  onCancelEdit(): void {
    this.isEditing = false;
  }

  onFinishEdit(): void {
    this.isEditing = false;
    this.edit.emit(this.editValue);
  }
}
