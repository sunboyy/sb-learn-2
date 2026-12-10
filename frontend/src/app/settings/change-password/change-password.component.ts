import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { SettingsService } from '../settings.service';
import { HeaderTextComponent } from '../../shared/header-text/header-text.component';
import { RegularTextFieldComponent } from '../../shared/regular-text-field/regular-text-field.component';
import { FormsModule } from '@angular/forms';
import { ErrorMessageComponent } from '../../shared/error-message/error-message.component';
import { RoundedButtonComponent } from '../../shared/rounded-button/rounded-button.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    HeaderTextComponent,
    RegularTextFieldComponent,
    FormsModule,
    ErrorMessageComponent,
    RoundedButtonComponent,
    TranslatePipe
  ]
})
export class ChangePasswordComponent {
  message = signal('');

  currentPassword = signal('');
  newPassword = signal('');
  confirmPassword = signal('');

  constructor(private settingsService: SettingsService) {}

  onUpdatePassword(): void {
    if (this.newPassword().length < 6) {
      this.message.set('The new password must be at least 6 characters long');
      return;
    }
    if (this.newPassword() !== this.confirmPassword()) {
      this.message.set('Confirm password does not match');
      return;
    }
    this.message.set('');
    this.settingsService
      .changePassword(this.currentPassword(), this.newPassword())
      .subscribe((res) => {
        if (res.success) {
          this.currentPassword.set('');
          this.newPassword.set('');
          this.confirmPassword.set('');
        } else {
          this.message.set(res.cause!);
        }
      });
  }
}
