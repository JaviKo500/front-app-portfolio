import { Component, OnInit } from '@angular/core';
import { SkillComponent } from '../../../components/skill/skill.component';
import { AptitudesComponent } from '../../../components/aptitudes/aptitudes.component';
import { TechLevelsComponent } from '../../../components/tech-levels/tech-levels.component';
import { InterestComponent } from '../../../components/interest/interest.component';

@Component({
  imports: [SkillComponent, TechLevelsComponent, AptitudesComponent, InterestComponent],
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
