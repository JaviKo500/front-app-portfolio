import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/**
 * Hace aparecer un elemento cuando entra en pantalla.
 *
 *   <div appReveal>...</div>                    sube y aparece
 *   <h2 appReveal="title">...</h2>              entrada de titular (sube un poco más)
 *   <li appReveal [revealDelay]="120">...</li>  con retraso en milisegundos
 *
 * La animación está en src/styles.css ([data-reveal]).
 */
@Directive({
  selector: '[appReveal]',
  host: {
    '[attr.data-reveal]': 'appReveal() || "up"',
    '[style.--reveal-delay.ms]': 'revealDelay()'
  }
})
export class RevealDirective implements OnInit, OnDestroy {
  public readonly appReveal = input<'up' | 'title' | ''>('');
  public readonly revealDelay = input(0);

  private _element: HTMLElement = inject(ElementRef).nativeElement;
  private _observer?: IntersectionObserver;

  ngOnInit(): void {
    this._observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this._element.classList.add('is-visible');
      this._observer?.disconnect();
    }, { threshold: 0.15 });

    this._observer.observe(this._element);
  }

  ngOnDestroy(): void {
    this._observer?.disconnect();
  }
}
