import { Component, inject } from '@angular/core';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-switch-theme',
  templateUrl: './switch-theme.component.html',
  styleUrls: ['./switch-theme.component.css']
})
export class SwitchThemeComponent {
  private _settingsService = inject(SettingsService);

  public isDarkTheme = this._settingsService.isDarkTheme;

  changeTheme = (): void => {
    this._settingsService.toggleTheme();
  }
}
