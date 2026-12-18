import { Injectable, computed, effect, signal } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

@Injectable({
  providedIn: 'root',
})
export class Theme {
  private readonly storageKey = 'portfolio-theme';
  readonly mode = signal<ThemeMode>(this.getInitialTheme());
  readonly isDark = computed(() => this.mode() === 'dark');
  readonly isLight = computed(() => this.mode() === 'light');

  constructor() {
    effect(() => {
      this.applyTheme(this.mode());
    });
  }

  toggle(): void {
    this.setTheme(this.mode() === 'dark' ? 'light' : 'dark');
  }

  setTheme(mode: ThemeMode): void {
    this.mode.set(mode);
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(this.storageKey, mode);
      } catch {
        // Ignore storage errors
      }
    }
  }

  private getInitialTheme(): ThemeMode {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (root.classList.contains('light') || root.getAttribute('data-theme') === 'light') {
        return 'light';
      }
      if (root.classList.contains('dark') || root.getAttribute('data-theme') === 'dark') {
        return 'dark';
      }
    }
    if (typeof localStorage !== 'undefined') {
      try {
        const stored = localStorage.getItem(this.storageKey);
        if (stored === 'light' || stored === 'dark') {
          return stored;
        }
      } catch {
        // Ignore storage errors
      }
    }
    return 'dark';
  }

  private applyTheme(mode: ThemeMode): void {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'dark' ? '#0c0c0e' : '#f6f5f0');
    }
  }
}
