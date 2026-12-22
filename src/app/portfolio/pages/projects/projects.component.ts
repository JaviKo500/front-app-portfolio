import { Component, inject } from '@angular/core';
import { ProjectService } from '../../../services/project.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  public projects = inject(ProjectService).projects;
}
