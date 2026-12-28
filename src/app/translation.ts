import { Injectable, effect, signal } from '@angular/core';

export type Language = 'vi' | 'en';

/** A piece of copy in both languages of the site. */
export interface Localized {
  vi: string;
  en: string;
}

const STORAGE_KEY = 'user_lang';

@Injectable({ providedIn: 'root' })
export class Translation {
  readonly lang = signal<Language>(this.initialLanguage());

  constructor() {
    effect(() => {
      document.documentElement.lang = this.lang();
    });
  }

  /** Resolves a localized text; plain strings are the same in both languages. */
  readonly t = (text: Localized | string): string =>
    typeof text === 'string' ? text : text[this.lang()];

  toggle(): void {
    const next: Language = this.lang() === 'vi' ? 'en' : 'vi';
    this.lang.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }

  private initialLanguage(): Language {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'vi' || stored === 'en') return stored;
    } catch {
      // Fall through to the browser's languages.
    }
    const supported = navigator.languages
      .map((l) => l.slice(0, 2).toLowerCase())
      .find((l) => l === 'vi' || l === 'en');
    return supported === 'vi' ? 'vi' : 'en';
  }
}
