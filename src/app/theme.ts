import { Injectable, computed, effect, signal } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'portfolio-theme';

/** The inline script in index.html sets data-theme before first paint; this keeps it in sync. */
@Injectable({ providedIn: 'root' })
export class Theme {
  readonly mode = signal<ThemeMode>(
    document.documentElement.dataset['theme'] === 'dark' ? 'dark' : 'light',
  );
  readonly isDark = computed(() => this.mode() === 'dark');

  constructor() {
    effect(() => {
      document.documentElement.dataset['theme'] = this.mode();
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', this.isDark() ? '#042b59' : '#b8eafe');
    });
  }

  toggle(): void {
    const next: ThemeMode = this.isDark() ? 'light' : 'dark';
    this.mode.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }
}
