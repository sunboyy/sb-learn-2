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
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss'],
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
export class SignInComponent implements OnInit {
  username = '';
  password = '';
  rememberMe = false;
  isLoading = signal(false);

  message = signal('');

  allowRegistration = signal(false);

  constructor(
    private authService: AuthService,
    private statusService: StatusService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.statusService.getStatus().subscribe((status) => {
      this.allowRegistration.set(status.allowSelfRegistration);
    });
  }

  onSignIn(): void {
    this.isLoading.set(true);
    this.authService.signIn(this.username, this.password, this.rememberMe).subscribe((message) => {
      this.isLoading.set(false);
      if (message) {
        this.message.set(message);
      } else {
        this.router.navigate(['']);
      }
    });
  }
}
