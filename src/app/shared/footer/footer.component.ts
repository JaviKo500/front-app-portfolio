import { Component, inject } from '@angular/core';
import { LucideArrowUpRight } from '@lucide/angular';
import { ContentService } from '../../services/content.service';
import { SocialMediaService } from '../../services/social-media.service';

@Component({
  imports: [LucideArrowUpRight],
  selector: 'app-footer',
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  protected content = inject(ContentService);
  protected socialMedias = inject(SocialMediaService).socialMedias;
  protected year = new Date().getFullYear();
}
