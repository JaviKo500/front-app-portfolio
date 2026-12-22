import { Component, inject } from '@angular/core';
import { SkillService } from '../../services/skill.service';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-skill',
  templateUrl: './skill.component.html',
  styleUrls: ['./skill.component.css']
})
export class SkillComponent {
  public skills = inject(SkillService).skills;
  public theme = inject(SettingsService).theme;
}
