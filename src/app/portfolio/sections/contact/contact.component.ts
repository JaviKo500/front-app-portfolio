import { Component, inject } from '@angular/core';
import { LucideSend } from '@lucide/angular';
import { ContentService } from '../../../services/content.service';
import { LanguageService } from '../../../services/language.service';
import { IllustrationComponent } from '../../../shared/ui/illustration.component';
import { RevealDirective } from '../../../shared/ui/reveal.directive';

@Component({
  imports: [LucideSend, IllustrationComponent, RevealDirective],
  selector: 'app-contact',
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  private _language = inject(LanguageService);
  protected text = this._language.text;

  protected content = inject(ContentService);

  // No hay servidor: el formulario abre la aplicación de correo con el mensaje listo.
  protected writeEmail(event: SubmitEvent): void {
    event.preventDefault();
    const form = new FormData(event.target as HTMLFormElement);
    const subject = this.text().contact.emailSubject(String(form.get('name')));
    const body = String(form.get('message'));

    window.location.href =
      `mailto:${this.content.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}
