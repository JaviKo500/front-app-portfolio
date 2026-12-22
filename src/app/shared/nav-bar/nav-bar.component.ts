import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideMapPin, LucideMenu, LucideMoon, LucideSun, LucideX } from '@lucide/angular';
import { ContentService } from '../../services/content.service';
import { SettingsService } from '../../services/settings.service';

@Component({
  imports: [RouterLink, LucideMapPin, LucideMenu, LucideMoon, LucideSun, LucideX],
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html'
})
export class NavBarComponent {
  private _settings = inject(SettingsService);

  protected content = inject(ContentService);
  protected isDarkTheme = this._settings.isDarkTheme;
  protected toggleTheme = this._settings.toggleTheme;

  // Menú desplegable en pantallas pequeñas
  protected isMenuOpen = signal(false);
  protected toggleMenu = (): void => this.isMenuOpen.update(isOpen => !isOpen);
  protected closeMenu = (): void => this.isMenuOpen.set(false);
}
