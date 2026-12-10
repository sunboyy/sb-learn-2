import { Component, OnInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { SettingsService } from '../settings.service';
import { UserService } from '../../user/user.service';
import {
  RoundedSelectOption,
  RoundedSelectComponent
} from '../../shared/rounded-select/rounded-select.component';
import { HeaderTextComponent } from '../../shared/header-text/header-text.component';
import { ErrorMessageComponent } from '../../shared/error-message/error-message.component';
import { RoundedButtonComponent } from '../../shared/rounded-button/rounded-button.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-preferences',
  templateUrl: './preferences.component.html',
  styleUrls: ['./preferences.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    HeaderTextComponent,
    RoundedSelectComponent,
    ErrorMessageComponent,
    RoundedButtonComponent,
    TranslatePipe
  ]
})
export class PreferencesComponent implements OnInit {
  languageOptions: RoundedSelectOption[] = [
    { label: 'English', value: 'en' },
    { label: 'ภาษาไทย', value: 'th' }
  ];

  language = signal('');

  message = signal('');
  isSaving = signal(false);

  constructor(
    private userService: UserService,
    private settingsService: SettingsService
  ) {}

  ngOnInit(): void {
    this.userService.getCurrentUser().subscribe((user) => {
      this.language.set(user.language);
    });
  }

  onSave(): void {
    this.isSaving.set(true);
    this.settingsService.updatePreferences(this.language()).subscribe((res) => {
      this.isSaving.set(false);
      if (res.success) {
        this.userService.updateCurrentUser();
      } else {
        this.message.set(res.cause!);
      }
    });
  }
}
