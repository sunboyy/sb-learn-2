import { Component, OnInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StatusService } from '../../shared/status.service';
import { AuthService } from '../auth.service';
import { ErrorMessageComponent } from '../../shared/error-message/error-message.component';
import { StripedHeaderComponent } from '../../shared/striped-header/striped-header.component';
import { FormsModule } from '@angular/forms';
import { RoundedTextFieldComponent } from '../../shared/rounded-text-field/rounded-text-field.component';
import { RoundedButtonComponent } from '../../shared/rounded-button/rounded-button.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    ErrorMessageComponent,
    StripedHeaderComponent,
    FormsModule,
    RoundedTextFieldComponent,
    RoundedButtonComponent,
    RouterLink,
    TranslatePipe
  ]
})
export class SignUpComponent implements OnInit {
  username = '';
  password = '';
  confirmPassword = '';

  isLoading = signal(false);
  message = signal('');

  constructor(
    private authService: AuthService,
    private statusService: StatusService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.statusService.getStatus().subscribe((status) => {
      if (!status.allowSelfRegistration) {
        this.router.navigate(['auth', 'sign-in']);
      }
    });
  }

  onSignUp(): void {
    if (this.username === '') {
      this.message.set('Username must not be empty');
      return;
    }
    if (this.password.length < 6) {
      this.message.set('Password must be at least 6 characters long.');
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.message.set('Confirm password does not match.');
      return;
    }
    this.isLoading.set(true);
    this.authService.register(this.username, this.password).subscribe((res) => {
      this.isLoading.set(false);
      if (res.success) {
        this.statusService.updateStatus();
        this.router.navigate(['auth', 'sign-in']);
      } else {
        this.message.set(res.cause!);
      }
    });
  }
}
