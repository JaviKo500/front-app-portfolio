import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/**
 * En pantallas táctiles (sin cursor), marca el elemento con la clase "in-focus"
 * mientras pasa por la franja central de la pantalla al hacer scroll.
 * Sustituye al hover: en móvil lo usan las imágenes e iconos en gris para
 * recuperar su color (variante "in-focus:" de src/styles.css).
 *
 *   <img appInFocus class="grayscale in-focus:grayscale-0">
 */
@Directive({
  selector: '[appInFocus]'
})
export class InFocusDirective implements OnInit, OnDestroy {
  /** Un único observador compartido por todos los elementos. */
  private static _observer?: IntersectionObserver;

  private _element: HTMLElement = inject(ElementRef).nativeElement;

  ngOnInit(): void {
    if (!matchMedia('(hover: none)').matches) return;

    // La franja central ocupa el 40 % del alto de la pantalla.
    InFocusDirective._observer ??= new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('in-focus', entry.isIntersecting);
      }
    }, { rootMargin: '-30% 0px -30% 0px' });

    InFocusDirective._observer.observe(this._element);
  }

  ngOnDestroy(): void {
    InFocusDirective._observer?.unobserve(this._element);
  }
}
