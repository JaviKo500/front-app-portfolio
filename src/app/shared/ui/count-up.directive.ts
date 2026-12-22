import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

const DURATION = 1400; // milisegundos

/**
 * Cuenta de 0 hasta el número indicado cuando el elemento entra en pantalla.
 *
 *   <span [appCountUp]="4"></span>
 */
@Directive({
  selector: '[appCountUp]'
})
export class CountUpDirective implements OnInit, OnDestroy {
  public readonly appCountUp = input.required<number>();

  private _element: HTMLElement = inject(ElementRef).nativeElement;
  private _observer?: IntersectionObserver;

  ngOnInit(): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this._element.textContent = String(reduceMotion ? this.appCountUp() : 0);
    if (reduceMotion) return;

    this._observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this._observer?.disconnect();
      this._count();
    }, { threshold: 0.6 });

    this._observer.observe(this._element);
  }

  ngOnDestroy(): void {
    this._observer?.disconnect();
  }

  private _count(): void {
    const target = this.appCountUp();
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 4); // frena al final
      this._element.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }
}
