import { Component, inject } from '@angular/core';
import { ExperienceService } from '../../../services/experience.service';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  private _experienceService = inject(ExperienceService);

  public experiences = this._experienceService.experiences;
  public education = this._experienceService.education;
}
