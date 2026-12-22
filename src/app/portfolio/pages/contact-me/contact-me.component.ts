import { Component, OnInit } from '@angular/core';
import { SocialMediaComponent } from '../../../components/social-media/social-media.component';

@Component({
  imports: [SocialMediaComponent],
  selector: 'app-contact-me',
  templateUrl: './contact-me.component.html',
  styleUrls: ['./contact-me.component.css']
})
export class ContactMeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
