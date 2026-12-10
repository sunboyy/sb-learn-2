import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { StatusService } from '../../shared/status.service';
import { User } from '../../user/user';
import { AdminService } from '../admin.service';
import { HeaderTextComponent } from '../../shared/header-text/header-text.component';
import { FormsModule } from '@angular/forms';
import { RoundedButtonComponent } from '../../shared/rounded-button/rounded-button.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [HeaderTextComponent, FormsModule, RoundedButtonComponent, TranslatePipe]
})
export class UserManagementComponent implements OnInit {
  users: User[] = [];

  isLoadingSelfRegistration = false;
  allowSelfRegistration = false;

  constructor(
    private adminService: AdminService,
    private statusService: StatusService
  ) {}

  ngOnInit(): void {
    this.statusService.getStatus().subscribe((status) => {
      this.allowSelfRegistration = status.allowSelfRegistration;
    });
    this.adminService.getAllUsers().subscribe((res) => {
      this.users = res.data ?? [];
    });
  }

  onSaveSelfRegistration(): void {
    this.isLoadingSelfRegistration = true;
    this.adminService
      .setAllowSelfRegistration(this.allowSelfRegistration ? 1 : 0)
      .subscribe((result) => {
        this.isLoadingSelfRegistration = false;
        this.allowSelfRegistration = Boolean(result.data?.value);
      });
  }
}
