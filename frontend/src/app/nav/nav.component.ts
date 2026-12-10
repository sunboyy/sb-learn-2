import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { UserService } from '../user/user.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink, TranslatePipe]
})
export class NavComponent implements OnInit {
  userAuthority = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.userService.getCurrentUserOrUndefined().subscribe((user) => {
      if (user) {
        this.userAuthority = user.authority;
      } else {
        this.userAuthority = '';
      }
    });
  }

  get isSignedIn(): boolean {
    return this.authService.isSignedIn;
  }

  onSignOut(): void {
    this.authService.signOut();
    this.router.navigate(['auth', 'sign-in']);
  }
}
