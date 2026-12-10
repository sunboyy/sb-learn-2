import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import {
  VerticalListComponent,
  VerticalListHandler
} from '../shared/vertical-list/vertical-list.component';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { HeaderTextComponent } from '../shared/header-text/header-text.component';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [HeaderTextComponent, VerticalListComponent, RouterOutlet, TranslatePipe]
})
export class SettingsComponent implements VerticalListHandler {
  private translate = inject(TranslateService);

  menus = [
    {
      label: this.translate.stream('settings.change-password.title'),
      icon: 'lock',
      path: 'change-password'
    },
    {
      label: this.translate.stream('settings.preferences.title'),
      icon: 'sliders-h',
      path: 'preferences'
    }
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  /**
   * VerticalListHandler implementation
   */
  verticalListGetItems(verticalList: VerticalListComponent): any[] {
    return this.menus;
  }

  verticalListGetLabelAtIndex(
    verticalList: VerticalListComponent,
    index: number
  ): Observable<string> {
    return this.menus[index].label;
  }

  verticalListGetIconAtIndex?(verticalList: VerticalListComponent, index: number): string {
    return this.menus[index].icon;
  }

  verticalListOnClickItemAtIndex(verticalList: VerticalListComponent, index: number): void {
    this.router.navigate(['settings', this.menus[index].path]);
  }

  verticalListIsItemSelectedAtIndex(verticalList: VerticalListComponent, index: number): boolean {
    if (!this.route.firstChild) {
      return false;
    }
    return this.route.firstChild.routeConfig.path === this.menus[index].path;
  }
}
