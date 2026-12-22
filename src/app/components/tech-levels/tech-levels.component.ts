import { Component, inject } from '@angular/core';
import { SkillService } from '../../services/skill.service';

@Component({
  selector: 'app-tech-levels',
  templateUrl: './tech-levels.component.html',
  styleUrls: ['./tech-levels.component.css']
})
export class TechLevelsComponent {
  public techLevels = inject(SkillService).techLevels;
}
