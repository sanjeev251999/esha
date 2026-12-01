import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Esha Aesthetic Centre logo: the official round badge (src/assets/media/brand/logo-*.webp)
 * plus the ESHA / AESTHETIC CENTRE wordmark, which stays readable at small sizes.
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <img
      class="logo-mark"
      src="assets/media/brand/logo-160.webp"
      srcset="assets/media/brand/logo-160.webp 160w, assets/media/brand/logo-320.webp 320w"
      sizes="56px"
      alt=""
      width="160"
      height="160"
      decoding="async"
    />
    <span class="words">
      <span class="name">ESHA</span>
      <span class="sub">Aesthetic Centre</span>
    </span>
  `,
  styles: `
    @use 'tokens' as *;
    :host { display: inline-flex; align-items: center; gap: 0.75rem; color: inherit; }
    .logo-mark { width: 4.4rem; height: 4.4rem; flex-shrink: 0; border-radius: 50%; filter: drop-shadow(0 3px 8px rgba(90, 21, 32, 0.28)); }
    .words { display: flex; flex-direction: column; line-height: 1; }
    .name { font-family: 'Cinzel', $font-display; font-weight: 700; font-size: 2rem; color: $maroon; letter-spacing: 0.08em; }
    .sub { font-family: 'Cinzel', $font-display; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.24em; text-transform: uppercase; color: $gold; margin-top: 0.3rem; }
    @include down($bp-sm) {
      .logo-mark { width: 3.6rem; height: 3.6rem; }
      .name { font-size: 1.65rem; }
      .sub { font-size: 0.6rem; }
    }
    :host(.on-dark) .name { color: #fff; }
    :host(.on-dark) .sub { color: $gold-light; }
  `,
})
export class Logo {
  /** Kept for compatibility with existing usages (was an SVG gradient id). */
  readonly gid = input<string>('esha-logo');
}
