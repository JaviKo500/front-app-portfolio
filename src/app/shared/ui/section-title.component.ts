import { Component, input } from '@angular/core';
import { RevealDirective } from './reveal.directive';

/**
 * Titular de sección. La segunda parte (muted) sale en gris.
 *
 *   <app-section-title text="Cómo" muted="trabajo" />
 */
@Component({
  selector: 'app-section-title',
  imports: [RevealDirective],
  host: { class: 'block' },
  template: `
    <h2 appReveal="title" class="display text-[min(2.25rem,10.5vw)] sm:text-5xl lg:text-6xl">
      {{ text() }}
      @if (muted()) {
        <span class="text-muted">{{ muted() }}</span>
      }
    </h2>
  `
})
export class SectionTitleComponent {
  public readonly text = input.required<string>();
  public readonly muted = input('');
}
