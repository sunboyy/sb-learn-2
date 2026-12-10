import { Component, ChangeDetectionStrategy } from '@angular/core';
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
  message = '';

  currentPassword = '';
  newPassword = '';
  confirmPassword = '';

  constructor(private settingsService: SettingsService) {}

  onUpdatePassword(): void {
    if (this.newPassword.length < 6) {
      this.message = 'The new password must be at least 6 characters long';
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.message = 'Confirm password does not match';
      return;
    }
    this.message = '';
    this.settingsService.changePassword(this.currentPassword, this.newPassword).subscribe((res) => {
      if (res.success) {
        this.currentPassword = '';
        this.newPassword = '';
        this.confirmPassword = '';
      } else {
        this.message = res.cause!;
      }
    });
  }
}
