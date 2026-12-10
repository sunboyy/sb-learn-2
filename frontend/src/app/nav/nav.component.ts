import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { UserService } from '../user/user.service';
import { SessionService } from '../shared/session.service';
import { map } from 'rxjs';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink, TranslatePipe]
})
export class NavComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isSignedIn = toSignal(inject(SessionService).isSignedIn, { requireSync: true });

  userAuthority = toSignal(
    inject(UserService)
      .getCurrentUserOrUndefined()
      .pipe(map((user) => user?.authority ?? '')),
    { requireSync: true }
  );

  onSignOut(): void {
    this.authService.signOut();
    this.router.navigate(['auth', 'sign-in']);
  }
}
