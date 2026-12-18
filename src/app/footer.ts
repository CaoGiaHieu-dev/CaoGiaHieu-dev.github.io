import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioData } from './portfolio-data';
import { Translation } from './translation';

@Component({
  selector: 'app-footer',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-stone-300/80 dark:border-zinc-800/90 py-10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-600 dark:text-zinc-400">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span class="font-medium text-stone-900 dark:text-stone-100">{{ i18n.t().footer.rights }}</span>
          <span class="text-stone-400 dark:text-zinc-600" aria-hidden="true">·</span>
          <span>{{ i18n.lang() === 'vi' ? data.profile.locationVi : data.profile.locationEn }}</span>
          <span class="text-stone-400 dark:text-zinc-600" aria-hidden="true">·</span>
          <a
            href="/googlefc9c0a8d71c0a31b.html"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono hover:text-stone-950 dark:hover:text-stone-100 transition-colors"
          >
            {{ i18n.t().footer.googleVerified }}
          </a>
        </div>

        <button
          type="button"
          (click)="scrollToTop()"
          class="font-mono font-semibold text-stone-700 dark:text-zinc-300 hover:text-stone-950 dark:hover:text-stone-50 inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>{{ i18n.t().footer.backToTop }}</span>
          <mat-icon class="text-sm leading-none">arrow_upward</mat-icon>
        </button>
      </div>
    </footer>
  `,
})
export class Footer {
  readonly data = inject(PortfolioData);
  readonly i18n = inject(Translation);

  scrollToTop(): void {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
